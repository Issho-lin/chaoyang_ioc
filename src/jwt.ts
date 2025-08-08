import { SignJWT, importPKCS8 } from "jose";

const PRIVATE_KEY = `-----BEGIN PRIVATE KEY-----
MC4CAQAwBQYDK2VwBCIEICZlcwbh6JAbq7V5EnBn6gmAHedQjAkIF8rBoPS8ro4b
-----END PRIVATE KEY-----
`;
const PROJECT_ID = "24TQH7AHW4";
const KEY_ID = "KC5BTC23UV";

const generate_jwt = async () => {
  const privateKey = await importPKCS8(PRIVATE_KEY, "EdDSA");
  const customHeader = {
    alg: "EdDSA",
    kid: KEY_ID,
  };
  const iat = Math.floor(Date.now() / 1000) - 30;
  const exp = iat + 900;
  const customPayload = {
    sub: PROJECT_ID,
    iat: iat,
    exp: exp,
  };
  return new Promise<string>((resolve) => {
    new SignJWT(customPayload)
      .setProtectedHeader(customHeader)
      .sign(privateKey)
      .then((token) => resolve(token));
  });
};
export default generate_jwt;
