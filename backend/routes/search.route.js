import express from "express";
import { searchPerson, searchMovies, searchTv, getSearchHistory, removeItemFromSearchHistory } from '../controllers/search.controller.js';

const router = express.Router();

router.get("/person/:query", searchPerson);
router.get("/movie/:query", searchMovies);
router.get("/tv/:query", searchTv);

router.get("/history", getSearchHistory);

router.delete("/history/:id", removeItemFromSearchHistory);

export default router;