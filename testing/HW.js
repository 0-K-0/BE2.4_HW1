import { RestaurantsModel } from "../Restaurant-model.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const connectIntoTheDB = async () => {
  console.log("establising bd connection...");
  try {
    await mongoose.connect(process.env.ConnectionURL);
    console.log("connection establised!");
  } catch (error) {
    console.log(error);
  }
};
connectIntoTheDB();

const db_disconnect = async () => {
  console.log("//////////////////////////////////");

  await mongoose.disconnect();
  console.log("disconnected!");
};
//Read all Restaurants
// const viewRestaurants = async () => {
//   try {
//     const allRestaurants = await RestaurantsModel.find();
//     console.log(allRestaurants);
//   } catch (error) {
//     console.error(error);
//   } finally {
//     console.log("//////////////////////////////////");
//   }
// };
// viewRestaurants();

//1
const deleteRestaurantById = async (restaurant_id) => {
  const delete_Restaurant =
    await RestaurantsModel.findByIdAndDelete(restaurant_id);
  console.log("Deleted!--", delete_Restaurant);
};
deleteRestaurantById("6a616a5d6c02f24234f8ee9e");

//2
const deleteRestaurantByName = async (restaurant_name) => {
  const delete_Restaurant =
    await RestaurantsModel.findOneAndDelete({name:restaurant_name});
  console.log("Deleted!--", delete_Restaurant);
};
deleteRestaurantByName("New Restaurant");
