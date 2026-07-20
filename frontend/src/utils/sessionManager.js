let inactivityTimer = null;

const INACTIVITY_TIMEOUT = 60 * 1000;

export const startInactivityTimer = () => {
  clearTimeout(inactivityTimer);

  inactivityTimer = setTimeout(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");

    alert("Session expired due to inactivity.");

    window.location.replace("/login");
  }, INACTIVITY_TIMEOUT);
};

export const resetInactivityTimer = () => {
  startInactivityTimer();
};

export const stopInactivityTimer = () => {
  clearTimeout(inactivityTimer);
};