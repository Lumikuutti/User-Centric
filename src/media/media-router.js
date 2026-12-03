import express from 'express';
import {
  deleteMediaItem,
  getMediaItemById,
  getMediaItems,
  postMediaItem,
  putMediaItem,
} from './media-controller.js';
import upload from '../middlewares/upload.js';

const mediaRouter = express.Router();

// apidoc "variables"
/**
 * @apiDefine all No authentication needed.
 */

/**
 * @apiDefine NotFoundError
 * @apiError NotFoundError searched for wasnt found.
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 404 Not Found
 *     {
 *       "error": {
 *         "message": "Not Found - /api/media/*",
 *         "status": 404
 *       }
 *     }
 */


mediaRouter.route('/')
/**
 * @api {get} /media MediaItems
 * @apiVersion 1.0.0
 * @apiName GetMedia
 * @apiGroup Media
 * @apiPermission all
 *
 * @apiDescription Get a list of Media Items
 *
 * @param {limit} Optional limit for how many items to get
 *
 * @apiParamExample {html} Request-Example:
 *    {/media?limit=2}
 *
 * @apiSuccess {List} list List of MediaItems.
 * @apiSuccess {Object} media Media Item
 * @apiSuccess {Number} media.media_id Id of the Media Item
 * @apiSuccess {Number} media.user_id ID of the User the Media Item belongs to
 * @apiSuccess {String} media.filename Name of the Media Item file
 * @apiSuccess {Number} media.filesize Size of the Media Item in bytes
 * @apiSuccess {String} media.media_type Type of the Media Item
 * @apiSuccess {String} media.title Title of the Media Item
 * @apiSuccess {String} media.description Description of the Media Item (optional)
 * @apiSuccess {Timestamp} media.created_at Time and Date when the Media Item was uploaded
 * 
 *
 * @apiSuccessExample Success-Response:
 *    HTTP/1.1 200 OK
 *    [{
 *      "media_id": 1,
        "user_id": 1,
        "filename": "example.jpg",
        "filesize": 1024,
        "media_type": "image/jpeg",
        "title": "Example",
        "description": "Example success",
        "created_at": "2026-11-26T16:02:30.000Z"
 *    }
 *    ...]
 *
 * @apiUse NotFoundError
 */
  .get(getMediaItems)
  .post(upload.single('file'), postMediaItem);

mediaRouter.route('/:id')
  .get(getMediaItemById)
  .put(putMediaItem)
  .delete(deleteMediaItem); // Poistoreitti

export default mediaRouter;