const express = require("express");
const router = express.Router();
const pool = require("./pool.js");
/* GET users listing. */
router.post("/addAddress", function (req, res, next) {
  pool.query(
    "select * from userAddresses where addressOne=? and addressTwo=? and zipcode=? and phone=?",
    [
      req.body.addressOne,
      req.body.addressTwo,
      req.body.zipcode,
      req.body.phone,
    ],
    function (error, result) {
      if (error) res.status(500).json({ error: error.sqlMessage, status: 500 });
      else {
        if (!result.length) {
          pool.query(
            "insert into userAddresses (phone, addressOne, addressTwo, state, city, zipcode, isDefault) values(?, ?, ?, ?, ?, ?, ?)",
            [
              req.body.phone,
              req.body.addressOne,
              req.body.addressTwo,
              req.body.state,
              req.body.city,
              req.body.zipcode,
              req.body.default,
            ],
            function (error, result) {
              if (error)
                res.status(500).json({ error: error.sqlMessage, status: 500 });
              else {
                res.status(200).json({
                  address: req.body,
                  message: "Address added successfully.",
                  status: 200,
                });
              }
            }
          );
        } else
          res.status(200).json({ status: 409, error: "Address already exist" });
      }
    }
  );
});

router.post("/getAll", function (req, res, next) {
  pool.query(
    "select * from userAddresses where phone=?",
    [req.body.phone],
    function (error, result) {
      if (error) res.status(500).json({ error: error.sqlMessage, status: 500 });
      else res.status(200).json({ status: 200, data: result });
    }
  );
});

router.post("/updateAddress", function (req, res, next) {
  pool.query(
    "update userAddresses set addressOne=?, addressTwo=?, city=?, state=?, zipcode=? where addressId=?",
    [
      req.body.addressOne,
      req.body.addressTwo,
      req.body.city,
      req.body.state,
      req.body.zipcode,
      req.body.addressId,
    ],
    function (error, result) {
      if (error) res.status(500).json({ error: error.sqlMessage, status: 500 });
      else
        res.status(200).json({
          address: req.body,
          message: "Address updated successfully.",
          status: 200,
        });
    }
  );
});

router.post("/deleteAddress", function (req, res) {
  pool.query(
    "delete from userAddresses where addressId=?",
    [req.body.addressId],
    function (error, result) {
      if (error) res.status(500).json({ error: error.sqlMessage, status: 500 });
      else
        res.status(200).json({
          addressId: req.body.addressId,
          message: "Address deleted successfully.",
          status: 200,
        });
    }
  );
});

router.post("/makeDefault", function (req, res) {
  pool.query(
    "update userAddresses set isDefault=0 where isDefault=1; update userAddresses set isDefault=1 where addressId=?",
    [req.body.addressId],
    function (error, result) {
      if (error) res.status(500).json({ error: error.sqlMessage, status: 500 });
      else
        res.status(200).json({
          addressId: req.body.addressId,
          message: "Default address changed successfully.",
          status: 200,
        });
    }
  );
});

module.exports = router;
