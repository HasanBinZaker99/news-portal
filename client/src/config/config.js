const production = "production";
const development = "development";

const mode = development;

let base_url = "";
if (mode === production) {
  base_url = "https://news-portal-tv6d.onrender.com";
} else {
  base_url = "http://localhost:5001";
}
export { base_url };
