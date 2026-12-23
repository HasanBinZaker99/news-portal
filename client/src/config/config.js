const production = "production";
const development = "development";

const mode = development;

let base_url = "";
if (mode === production) {
  base_url = "";
} else {
  const base_url = import.meta.env.VITE_API_URL || "http://localhost:5001";
}
export { base_url };
