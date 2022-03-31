var express = require("express");
var router = express.Router();
var pool = require("./pool.js");

router.post("/getCart", function (req, res, next) {
  pool.query(
    "select * from userCart where cartId=?",
    [req.body.cartId],
    function (error, result) {
      if (error) res.status(500).json({ error: error.sqlMessage, status: 500 });
      else {
        let newCartItems = JSON.parse(req.body.cartItems);
        if (!result.length) {
          pool.query(
            "insert into userCart (cartId, phone, items, price, discount, totalAmount) values(?, ?, ?, ?, ?, ?)",
            [
              req.body.cartId,
              req.body.cartId,
              req.body.cartItems,
              req.body.price,
              req.body.discount,
              req.body.totalAmount,
            ],
            function (error, result) {
              if (error)
                res.status(500).json({ error: error.sqlMessage, status: 500 });
              else {
                res.status(200).json({
                  data: req.body,
                  status: 200,
                });
              }
            }
          );
        } else {
          let results = result.length ? Object.assign({}, result[0]) : [];
          let inCartItems = results?.items ? JSON.parse(results.items) : [];

          newCartItems = [
            ...inCartItems.filter(
              (cartItem) =>
                !newCartItems
                  .map((newItem) => newItem.cart_item_id)
                  .includes(cartItem.cart_item_id)
            ),
            ...newCartItems,
          ];
          pool.query(
            "update usercart set items=?, price=?, discount=?, totalAmount=? where cartId=?",
            [
              JSON.stringify(newCartItems),
              req.body.price,
              req.body.discount,
              req.body.totalAmount,
              req.body.cartId,
            ],
            function (error, result) {
              if (error)
                res.status(500).json({ error: error.sqlMessage, status: 500 });
              else {
                res.status(200).json({
                  data: { ...req.body, items: newCartItems },
                  status: 200,
                });
              }
            }
          );
        }
      }
    }
  );
});

router.post("/updateCart", function (req, res, next) {
  pool.query(
    "update usercart set items=?, price=?, discount=?, totalAmount=? where cartId=?",
    [
      req.body.cartItems,
      req.body.price,
      req.body.discount,
      req.body.totalAmount,
      req.body.cartId,
    ],
    function (error, result) {
      if (error) res.status(500).json({ error: error.sqlMessage, status: 500 });
      else
        res.status(200).json({
          cartId: req.body.cartId,
          message: "cart updated successfully.",
          status: 200,
        });
    }
  );
});

module.exports = router;
