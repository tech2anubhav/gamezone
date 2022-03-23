export const checkMobileNumber = (userName) => {
  if (!userName.length) {
    return "Please Enter Email/Mobile";
  } else if (!isNaN(userName)) {
    if (userName.slice(0, 1) < 6 || userName.length !== 10)
      return "Invalid Mobile No.";
    return null;
  } else {
    if (/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(userName))
      return null;
    return "Invalid Email";
  }
};

export const checkEmail = (email) => {
  if (!email.length) {
    return "Please Enter Email";
  } else if (!isNaN(email)) return "Invalid Email";
  else {
    if (/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) return null;
    return "Invalid Email";
  }
};

export const checkPassword = (password) => {
  if (password.length > 7) return null;
  return "Invalid Password";
};

export const checkName = (name) => {
  if (name.includes(" ") && name.length > 5) return null;
  return "Please Enter Full Name";
};
