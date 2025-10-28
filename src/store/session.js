export function setSession(user) {
  localStorage.setItem("ticketapp_session", JSON.stringify(user));
}

export function getSession() {
  return JSON.parse(localStorage.getItem("ticketapp_session"));
}

export function clearSession() {
  localStorage.removeItem("ticketapp_session");
}
