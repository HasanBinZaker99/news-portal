const production = "production";
const local = "dev";
const local_api_url = "http://localhost:5001";
const production_api_url = "https://mynews-api.onrender.com";
// production_api_url is the address of backend api after deployment to a live server.
const mode = local;
let base_api_url = "";

if (mode === production) {
  base_api_url = production_api_url;
} else {
  base_api_url = local_api_url;
}
export { base_api_url };
