var express = require("express");
var router = express.Router();
var pool = require("./pool.js");
var upload = require("./multer");
let otpGenerator = require("otp-generator");

router.post("/checkUser", function (req, res, next) {
  let Q = "";
  if (req.body.userName.includes("@"))
    Q = "SELECT * FROM userdetails WHERE email=? AND password=?";
  else Q = "SELECT * FROM userdetails WHERE phone=? AND password=?";
  pool.query(
    Q,
    [req.body.userName, req.body.password],
    function (error, result) {
      if (error) {
        res.status(500).json({ result: false });
      } else {
        if (result.length === 1)
          res.status(200).json({
            status: 200,
            message: "User logged in successfully",
            data: result[0],
          });
        else
          res
            .status(500)
            .json({ error: "Invalid username or password", data: [] });
      }
    }
  );
});

router.post("/checkusermobilenumber", function (req, res, next) {
  pool.query(
    "select * from userdetails where phone=?",
    [req.body.phone],
    function (error, result) {
      if (error) {
        console.log(error);
        res.status(500).json({ result: false });
      } else {
        if (result.length === 1)
          res.status(200).json({ result: true, data: result[0] });
        else res.status(200).json({ result: false });
      }
    }
  );
});

router.post("/displayall", function (req, res, next) {
  pool.query(
    "select * from userdetails where phone=?",
    [req.body.phone],
    function (error, result) {
      if (error) res.status(500).json({ result: false });
      else res.status(200).json({ result: true, data: result[0] });
    }
  );
});

router.post("/insertuserdetails", function (req, res, next) {
  pool.query(
    "insert into userdetails set email=?,phone=?,firstName=?,lastName=?,password=?,status='active'",
    [
      req.body.email,
      req.body.phone,
      req.body.firstName,
      req.body.lastName,
      req.body.password,
    ],
    function (error, result) {
      if (error) {
        console.log(error);
        res.status(500).json({ result: false });
      } else {
        res.status(200).json({ result: true });
      }
    }
  );
});

router.post("/defaultAddress", function (req, res, next) {
  pool.query(
    "update userdetails set addressone=?, addresstwo=?, city=?, state=?, zipcode=?, addressstatus=? where phone=?",
    [
      req.body.address1,
      req.body.address2,
      req.body.city,
      req.body.state,
      req.body.zipcode,
      true,
      req.body.phone,
    ],
    function (error, result) {
      if (error) {
        res.status(500).json({ result: false });
      } else {
        res.status(200).json({ result: true });
      }
    }
  );
});

router.post("/addCart", function (req, res, next) {
  pool.query(
    "update userdetails set cart=? where phone=?",
    [req.body.cart, req.body.phone],
    function (error, result) {
      if (error) {
        console.log(error);
        res.status(500).json({ result: false });
      } else {
        res.status(200).json({ result: true });
      }
    }
  );
});

router.post("/updateUserData", function (req, res, next) {
  pool.query(
    "update userdetails set firstName=?, lastName=?, email=?, password=?, phone=? where phone=?",
    [
      req.body.firstName,
      req.body.lastName,
      req.body.email,
      req.body.password,
      req.body.phone,
      req.body.phone,
    ],
    function (error, result) {
      if (error) {
        res.status(500).json({ status: 500, error: error });
      } else {
        res.status(200).json({
          status: 200,
          data: req.body,
          message: "Profile updated successfully.",
        });
      }
    }
  );
});

router.post(
  "/updateUserImage",
  upload.single("file"),
  function (req, res, next) {
    pool.query(
      "update userdetails set picture=? where phone=?",
      [req.body.name, req.body.phone],
      function (error, result) {
        if (error) {
          res.status(500).json({ result: { status: 500, error: error } });
        } else {
          res.status(200).json({
            result: {
              status: 200,
              image: req.body.name,
              message: "Image uploaded successfully.",
            },
          });
        }
      }
    );
  }
);
module.exports = router;
