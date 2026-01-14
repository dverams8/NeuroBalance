export function checkAuth() {
  const id = localStorage.getItem("usuario_id");

  if (!id || id === "undefined" || id === "null") {
    window.location.href = "http://localhost:5173/";
  }
}
