export const checkUserName = (userName) => {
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

export const checkMobileNumber = (mobile) => {
  if (!mobile) return "Please Enter Mobile No.";
  else if (mobile.slice(0, 1) < 6 || mobile.length !== 10)
    return "Invalid Mobile No.";
  return null;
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
  if (!password) return "Please Enter password.";
  else if (password.length > 7) return null;
  return "Password must be 8 characters long";
};

export const checkCnfPassword = (cnfPassword, match) => {
  if (!cnfPassword) return "Please Re-Enter password.";
  else if (cnfPassword.length > 7 && match) return null;
  return "Passwords do not match";
};

export const checkFirstName = (firstName) => {
  if (!firstName) return "Please Enter First Name.";
  else if (firstName.length > 4) return null;
  return "First Name must contain 4 characters";
};

export const checkLastName = (lastName) => {
  if (!lastName) return "Please Enter Last Name.";
  else if (lastName.length > 4) return null;
  return "Last Name must contain 4 characters";
};
