/**
 * Strict HTTP/HTTPS URL pattern supporting domains (including `www.` and punycode TLDs),
 * `localhost`, IPv4 hosts, optional port (1–65535), path, query string, and hash fragment.
 *
 * @example
 * urlRegex.test("https://www.example.com:8080/path?a=1#top"); // true
 * urlRegex.test("http://localhost:3000/api"); // true
 * urlRegex.test("ftp://example.com"); // false
 */
export const urlRegex =
  /^https?:\/\/(?:(?=[a-zA-Z0-9.-]{1,253}(?:[:/?#]|$))(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+(?:[a-zA-Z]{2,63}|xn--[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,57}[a-zA-Z0-9])?)|localhost|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))(?::(?:6553[0-5]|655[0-2]\d|65[0-4]\d{2}|6[0-4]\d{3}|[1-5]\d{4}|[1-9]\d{0,3}))?(?:[/?#][^\s]*)?$/i;

/**
 * Valid fully qualified domain name pattern (RFC 1035, max 253 characters, max 63 per label,
 * supports standard and punycode TLDs).
 *
 * @example
 * domainRegex.test("sub.example.co.uk"); // true
 * domainRegex.test("-invalid.com"); // false
 */
export const domainRegex =
  /^(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+(?:[a-zA-Z]{2,63}|xn--[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,57}[a-zA-Z0-9])?)$/;

/**
 * Strict IPv4 address pattern validating each octet from `0` to `255` without leading zeros.
 *
 * @example
 * ipv4Regex.test("192.168.1.1"); // true
 * ipv4Regex.test("256.0.0.1"); // false
 */
export const ipv4Regex =
  /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

/**
 * Standard RFC 4291 IPv6 address pattern supporting full, compressed (`::`),
 * loopback (`::1`), unspecified (`::`), and IPv4-mapped/embedded addresses.
 * Built with disjoint group-count branches and bounded length (2–45 chars) for $O(1)$ execution.
 *
 * @example
 * ipv6Regex.test("2001:db8::8a2e:370:7334"); // true
 * ipv6Regex.test("::ffff:192.0.2.128"); // true
 * ipv6Regex.test("2001::db8::1"); // false
 */
export const ipv6Regex =
  /^(?=.{2,45}$)(?:(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,7}:|(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,6}|:(?:(?::[0-9a-fA-F]{1,4}){1,7}|:)|(?:[0-9a-fA-F]{1,4}:){6}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}|(?:[0-9a-fA-F]{1,4}:){1,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}|(?:[0-9a-fA-F]{1,4}:){1,4}:[0-9a-fA-F]{1,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}|:(?::[0-9a-fA-F]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})$/;

/**
 * IEEE 802 MAC address pattern using consistent colon (`:`) or hyphen (`-`) separators.
 *
 * @example
 * macAddressRegex.test("00:1A:2B:3C:4D:5E"); // true
 * macAddressRegex.test("00-1a-2b-3c-4d-5e"); // true
 * macAddressRegex.test("00:1A-2B:3C:4D:5E"); // false
 */
export const macAddressRegex =
  /^(?:[0-9A-Fa-f]{2}([-:])(?:[0-9A-Fa-f]{2}\1){4}[0-9A-Fa-f]{2})$/;

/**
 * CSS hexadecimal color pattern supporting 3, 4, 6, or 8 hex digits prefixed with `#`.
 *
 * @example
 * hexColorRegex.test("#fff"); // true
 * hexColorRegex.test("#1a2b3cff"); // true
 * hexColorRegex.test("#12345"); // false
 */
export const hexColorRegex =
  /^#(?:[0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/;

/**
 * MongoDB ObjectId pattern (24 hexadecimal characters, case-insensitive).
 *
 * @example
 * mongoObjectIdRegex.test("507f1f77bcf86cd799439011"); // true
 * mongoObjectIdRegex.test("507f1f77bcf86cd79943901z"); // false
 */
export const mongoObjectIdRegex = /^[0-9a-fA-F]{24}$/;

/**
 * Semantic Versioning (SemVer 2.0.0) pattern supporting optional prerelease and build metadata.
 *
 * @example
 * semverRegex.test("1.0.0"); // true
 * semverRegex.test("2.1.3-beta.1+exp.sha.5114f85"); // true
 * semverRegex.test("01.0.0"); // false
 */
export const semverRegex =
  /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*)?(?:\+[0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*)?$/;
