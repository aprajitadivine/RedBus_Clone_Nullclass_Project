const express=require("express")
const router=express.Router();
const bookingController=require("../controller/bookingController")

router.post("/booking",bookingController.createBooking);
router.get("/booking/:id",bookingController.getBookingByCustomer);
router.patch("/booking/:id/cancel", bookingController.cancelBooking);
router.patch("/booking/:id/refund-status", bookingController.updateRefundStatus);
router.get("/booking/:id/refund-status", bookingController.getRefundStatus);
module.exports=router;