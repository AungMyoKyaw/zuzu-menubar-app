# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in ZuZu, please report it by creating a private security advisory on GitHub or by emailing the maintainer directly.

Please do not create a public GitHub issue for security vulnerabilities.

## Security Considerations

### Data Handling

- **Local Storage**: User preferences are stored in localStorage. No sensitive data is transmitted externally.
- **Clipboard**: The application copies converted text to clipboard only when explicitly enabled by the user.
- **No Network Requests**: The application does not make any external network requests. All text conversion happens locally.

### Electron Security

This application follows Electron security best practices:

- Context isolation is maintained
- No remote content is loaded in production
- Node integration is limited to the main process

### Dependencies

We recommend regularly updating dependencies to ensure security patches are applied:

```shell
npm audit
npm audit fix
```

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | :white_check_mark: |

## Disclosure Policy

When a security vulnerability is reported:

1. We will acknowledge receipt of the report within 48 hours
2. We will investigate and confirm the vulnerability
3. We will release a patch as soon as possible
4. We will publicly disclose the vulnerability after the patch is released
