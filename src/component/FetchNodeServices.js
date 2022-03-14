let axios = require("axios");
let serverURL = "http://localhost:4000";

const getData = async (url) => {
  try {
    const response = await fetch(`${serverURL}/${url}`);
    return await response.json();
  } catch (e) {
    return null;
  }
};

const postDataAndImage = async (url, formData, config) => {
  try {
    let response = await axios.post(`${serverURL}/${url}`, formData, config);
    return response.data.result;
  } catch (e) {
    return null;
  }
};

const postData = async (url, body) => {
  try {
    const response = await fetch(`${serverURL}/${url}`, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "application/json;charset=utf-8" },
      body: JSON.stringify(body),
    });
    return await response.json();
  } catch (e) {
    return null;
  }
};

export { postDataAndImage, serverURL, getData, postData };
