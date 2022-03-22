export const checkMobileNumber = (userName) => {
  if (!userName.length) {
    return "Please Enter Email/Mobile";
  } else if (!isNaN(userName)) {
    if (userName.slice(0, 1) < 6 || userName.length !== 10)
      return "INVALID_MOBILE_NUMBER";
    return null;
  } else {
    if (/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(userName))
      return null;
    return "INVALID_EMAIL";
  }
};

export const checkPassword = (password) => {
  if (password.length > 7) return null;
  return "Invalid Password";
};
