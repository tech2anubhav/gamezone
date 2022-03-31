const express = require("express");
const router = express.Router();
const pool = require("./pool.js");
const otpGenerator = require("otp-generator");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "gamezoneplus91@gmail.com",
    pass: "plus91@123",
  },
});

router.post("/generateOtp", function (req, res, next) {
  const phone = req.body.phone;
  const email = req.body.email;
  const otpFor = req.body.otpFor;
  pool.query(
    "select * from userdetails where phone=? or email=?",
    [phone, email],
    function (error, result) {
      if (error) res.status(500).json({ error: error.sqlMessage, status: 500 });
      else if (result.length && otpFor === "register")
        res.status(409).json({ error: "Email and phone already registered." });
      else if (
        !result.length &&
        (otpFor === "forgotPassword" || otpFor === "login")
      )
        res.status(409).json({
          error:
            "No account associated with this " + (email ? "email." : "Phone."),
        });
      else {
        let field = [];
        if (!phone && email) field = [email?.substring(0, 9)];
        else field = [phone];
        pool.query(
          "select * from userVerification where phone=?",
          field,
          function (error, result) {
            if (error) {
              res.status(500).json({ error: error.sqlMessage, status: 500 });
            } else {
              let otp = otpGenerator.generate(4, {
                digits: true,
                lowerCaseAlphabets: false,
                specialChars: false,
                upperCaseAlphabets: false,
              });

              const mailOptions = {
                from: "gamezoneplus91@gmail.com",
                to: email,
                subject: `${otpFor.toUpperCase()} verification`,
                text: `Your OTP for ${otpFor.toUpperCase()} verification is "${otp}"`,
              };

              let field2 = [];
              if (!phone && email) {
                field2 = [otp, email?.substring(0, 9)];
              } else {
                field2 = [otp, phone];
              }

              if (!result.length) {
                pool.query(
                  "insert into userVerification set otp=?,phone=?",
                  field2,
                  function (error, result) {
                    if (error) {
                      res
                        .status(500)
                        .json({ error: error.sqlMessage, status: 500 });
                    } else {
                      transporter.sendMail(mailOptions, function (error) {
                        if (error) {
                          res
                            .status(500)
                            .json({ error: "Invalid email..!", status: 500 });
                        } else {
                          res.status(200).json({
                            status: 200,
                            message: `OTP sent to ${phone ? phone : email}`,
                          });
                        }
                      });
                    }
                  }
                );
              } else {
                pool.query(
                  "update userVerification set otp=? where phone=?",
                  field2,
                  function (error, result) {
                    if (error) {
                      res
                        .status(500)
                        .json({ error: error.sqlMessage, status: 500 });
                    } else {
                      transporter.sendMail(mailOptions, function (error) {
                        if (error) {
                          res
                            .status(500)
                            .json({ error: "Invalid email..!", status: 500 });
                        } else {
                          res.status(200).json({
                            status: 200,
                            message: `OTP sent to ${phone ? phone : email}`,
                          });
                        }
                      });
                    }
                  }
                );
              }
            }
          }
        );
      }
    }
  );
});

router.post("/verifyUser", function (req, res, next) {
  const otp = req.body.otp;
  const phone = req.body.phone;
  const email = req.body.email;
  const trimmedEmail = email?.substring(0, 9);
  let field = phone ? [phone] : [trimmedEmail];
  pool.query(
    "select * from userVerification where phone=?",
    field,
    function (error, result) {
      if (error) {
        res.status(500).json({ error: error.sqlMessage, status: 500 });
      } else if (result[0]?.otp === otp) {
        const firstName = req.body.firstName;
        const lastName = req.body.lastName;
        const password = req.body.password;
        const otpFor = req.body.otpFor;
        let query = "";
        let successMessage = "";
        let fields = [];
        let updatedDetails = {};

        if (otpFor === "forgotPassword") {
          query = "update userdetails set password=? where phone=? or email=?";
          successMessage = "Password updated successfully.";
          fields = [password, phone, email];
        } else if (otpFor === "login") {
          query = "select * from userdetails where phone=? or email=?";
          successMessage = "User LoggedIn successfully.";
          fields = [phone, email];
        } else if (otpFor === "updateProfile") {
          (query =
            "update userdetails set email=?, phone=?, firstName=?, lastName=?, password=? where phone=?"),
            (successMessage = "Profile Updated Successfully.");
          fields = [email, phone, firstName, lastName, password, phone];
          updatedDetails = {
            email: email,
            firstName: firstName,
            lastName: lastName,
            password: password,
            phone: phone,
          };
        } else {
          query =
            "insert into userdetails set email=?, phone=?, firstName=?, lastName=?, password=?, token='isValid', status='active'";
          successMessage = "Registration Successful.";
          fields = [email, phone, firstName, lastName, password];
        }

        pool.query(query, fields, function (error, result) {
          if (error) {
            res.status(500).json({ error: error.sqlMessage, status: 500 });
          } else {
            res.status(200).json({
              data: Object.keys(updatedDetails).length
                ? updatedDetails
                : result[0],
              message: successMessage,
              status: 200,
            });
          }
        });
      } else res.status(400).json({ error: "Invalid OTP", status: 400 });
    }
  );
});

module.exports = router;
