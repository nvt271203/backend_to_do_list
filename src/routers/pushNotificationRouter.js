import * as pushNotificationController from '../controllers/pushNotificationController.js';
import express from 'express';
const pushNotificationRouter = express.Router();
pushNotificationRouter.get('/sendNotification', pushNotificationController.sendNotification);
pushNotificationRouter.post('/sendNotificationToDevice', pushNotificationController.sendNotificationToDevice);
pushNotificationRouter.post('/sendAlarmNotification', pushNotificationController.sendAlarmNotification);
export default pushNotificationRouter;