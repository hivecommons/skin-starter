# Hub Authoring API Contract

**Source:** `github.com/hivecommons/hive` — PR #23085 (`src/pkg/dashboard/api_skins.go`), GET `/api/skins/authoring`

---

## Endpoint

```
GET /api/skins/authoring?skin=<base64url-encoded-yaml>
```

Validates a skin document without installing it. Returns validation problems or success with computed digest.

---

## Request

### Query Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `skin` | string | Yes | Base64URL-encoded skin YAML (no padding) |

### Encoding

```go
// Go example
yamlBytes, _ := yaml.Marshal(skin)
encoded := base64.URLEncoding.WithEncoding(base64.NoPadding).EncodeToString(yamlBytes)
url := "/api/skins/authoring?skin=" + encoded
```

---

## Response

### Success (200)

```json
{
  "valid": true,
  "digest": "sha256:a1b2c3d4e5f6...",
  "warnings": [
    { "code": "SKIN-CSS-001", "field": "spec.theme.custom_css", "message": "Custom CSS is 28 KiB, close to 32 KiB limit", "fix": "Consider moving colors to tokens" }
  ]
}
```

### Validation Failure (200)

```json
{
  "valid": false,
  "problems": [
    {
      "code": "SKIN-THEME-001",
      "field": "spec.theme.tokens.--invalid-token",
      "message": "The token --invalid-token in spec.theme.tokens is not one a skin may set.",
      "fix": "Use a token from the dashboard token list, such as --brand or --surface-0, or remove it."
    },
    {
      "code": "SKIN-LAYOUT-003",
      "field": "spec.layouts.spoke.base.hide[0]",
      "message": "spec.layouts.spoke.base.hide tries to hide \"overview-section\", but the overview section always shows.",
      "fix": "Remove \"overview-section\" from the hide list; collapse it instead if it takes too much room."
    }
  ],
  "digest": "sha256:a1b2c3d4e5f6..."
}
```

### Error (4xx/5xx)

```json
{
  "error": "invalid_request",
  "message": "skin parameter is required"
}
```

---

## Problem Object

```json
{
  "code": "SKIN-XXX-NNN",
  "field": "json.path.to.field",
  "message": "Human-readable description",
  "fix": "Suggested fix"
}
```

Matches the `Problem` struct in `github.com/hivecommons/hive/pkg/dashboard/skin`.

---

## Usage in Workflow

### 1. After Generating Skin

```bash
# Encode skin.yaml
SKIN_B64=$(base64 -w0 skin.yaml | tr '+/' '-_' | tr -d '=')
# Call authoring API
curl "https://hub.hivecommons.dev/api/skins/authoring?skin=$SKIN_B64"
```

### 2. In CI/CD

```yaml
# .github/workflows/validate-skin.yml
- name: Validate skin
  run: |
    SKIN_B64=$(base64 -w0 skin.yaml | tr '+/' '-_' | tr -d '=')
    RESPONSE=$(curl -s "https://hub.hivecommons.dev/api/skins/authoring?skin=$SKIN_B64")
    VALID=$(echo "$RESPONSE" | jq -r '.valid')
    if [ "$VALID" != "true" ]; then
      echo "$RESPONSE" | jq '.problems[] | "\(.code) \(.field): \(.message) Fix: \(.fix)"'
      exit 1
    fi
    echo "Skin valid. Digest: $(echo "$RESPONSE" | jq -r '.digest')"
```

### 3. In skin-designer Skill

The skill can optionally call this API after local validation:

```python
async def verify_with_hub(skin_yaml: str) -> AuthoringResponse:
    encoded = base64.urlsafe_b64encode(skin_yaml.encode()).decode().rstrip('=')
    url = f"https://hub.hivecommons.dev/api/skins/authoring?skin={encoded}"
    async with httpx.AsyncClient() as client:
        resp = await client.get(url, timeout=10.0)
        return resp.json()
```

**Note:** This is the **only** network call the skill should make, and only for post-generation verification. All generation-time validation is local.

---

## Digest Verification

The response includes `digest` (SHA-256 of canonical JSON). Verify it matches your local computation:

```python
local_digest = compute_digest(skin)  # From skill workflow step 10
remote_digest = response["digest"]
assert local_digest == remote_digest, "Digest mismatch!"
```

If they differ, the skin YAML has non-deterministic encoding (key order, whitespace, nulls). Re-encode with canonical JSON rules.

---

## Rate Limits

- Unauthenticated: 60 req/min
- Authenticated (hub token): 300 req/min
- Exceeding returns 429 with `Retry-After` header

---

## Related Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/skins` | GET | List published skins |
| `/api/skins` | POST | Publish skin (auth required) |
| `/api/skins/{id}` | GET | Get skin by ID |
| `/api/skins/{id}/versions` | GET | List skin versions |
| `/api/skins/authoring` | GET | Validate skin (this doc) |

---

## Implementation Notes (from hive)

The authoring handler in `src/pkg/dashboard/api_skins.go`:

1. Decodes base64URL `skin` parameter
2. Parses YAML to `skin.Skin` struct
3. Calls `skin.Validate(skin)`
4. Computes digest via `skin.Digest(skin)`
5. Returns problems or success

The validation is **identical** to spoke/hub runtime validation — if authoring passes, the skin will work in production.