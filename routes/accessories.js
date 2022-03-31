var express = require("express");
var router = express.Router();
var pool = require("./pool.js");
var upload = require("./multer");

/* GET home page. */
router.post("/addnewaccessories", upload.any(), function (req, res, next) {
  pool.query(
    "insert into accessories(categoryid,subcategoryid,accessoryname,description,price,picture,stock,rented,rentamt,offer) values(?,?,?,?,?,?,?,?,?,?)",
    [
      req.body.categoryid,
      req.body.subcategoryid,
      req.body.accessoryname,
      req.body.description,
      req.body.price,
      req.files[0].originalname,
      req.body.stock,
      req.body.rented,
      req.body.rentamt,
      req.body.offer,
    ],
    function (error, result) {
      if (error) {
        console.log(error);
        console.log(sql);
        res.status(500).json({ result: false });
      } else {
        res.status(200).json({ result: true });
      }
    }
  );
});

router.get("/displayall", function (req, res) {
  pool.query("select * from accessories", function (error, result) {
    if (error) {
      res.status(500).json([]);
    } else {
      res.status(200).json(result);
    }
  });
});

router.get("/getAllAccessories", function (req, res, next) {
  pool.query("select * from accessories", function (error, result) {
    if (error) {
      res.status(500).json({
        data: [],
        error: { error, msg: "Unable to fetch accessories" },
        status: 500,
      });
    } else {
      res.status(200).json({ data: result, msg: "success", status: 200 });
    }
  });
});

router.post("/displayaccessorybysubcategoryid", function (req, res) {
  pool.query(
    "select * from accessories where subcategoryid=?",
    [req.body.subcategoryid],
    function (error, result) {
      if (error) {
        res.status(500).json([]);
      } else {
        res.status(200).json(result);
      }
    }
  );
});

router.post("/findaccessory", function (req, res) {
  pool.query(
    "select * from accessories where categoryid=?",
    [req.body.categoryId],
    function (error, result) {
      if (error) {
        res.status(500).json([]);
      } else {
        res.status(200).json(result);
      }
    }
  );
});

router.get("/offeraccessoriec", function (req, res) {
  pool.query(
    "select * from accessories where offer>0",
    function (error, result) {
      if (error) {
        res.status(500).json([]);
      } else {
        res.status(200).json(result);
      }
    }
  );
});

router.post("/editicon", upload.single("picture"), function (req, res, next) {
  pool.query(
    "update accessories set picture=? where accesseoryid=?",
    [req.file.originalname, req.body.accesseoryid],
    function (error, result) {
      if (error) {
        res.status(500).json({ result: false });
      } else {
        res.status(200).json({ result: true });
      }
    }
  );
});

router.post("/editaccessories", function (req, res, next) {
  pool.query(
    "update accessories set categoryid=?, subcategoryid=?, accessoryname=?, description=?, price=?, rentamt=?, offer=?, stock=?, rented=? where accessoryid=?",
    [
      req.body.categoryid,
      req.body.subcategoryid,
      req.body.accessoryname,
      req.body.description,
      req.body.price,
      req.body.rentamt,
      req.body.offer,
      req.body.stock,
      req.body.rented,
      req.body.accessoryid,
    ],
    function (error, result) {
      if (error) res.status(500).json({ result: false });
      else res.status(200).json({ result: true });
    }
  );
});

router.post(
  "/editpicture",
  upload.single("picture"),
  function (req, res, next) {
    pool.query(
      "update accessories set picture=? where accessoryid=?",
      [req.file.originalname, req.body.accessoryid],
      function (error, result) {
        if (error) res.status(500).json({ result: false });
        else res.status(200).json({ result: true });
      }
    );
  }
);

router.post("/deleteaccessories", function (req, res, next) {
  pool.query(
    "delete from accessories where  accesseoryid=?",
    [req.body.accesseoryid],
    function (error, result) {
      if (error) {
        res.status(500).json({ result: false });
      } else {
        res.status(200).json({ result: true });
      }
    }
  );
});
module.exports = router;
