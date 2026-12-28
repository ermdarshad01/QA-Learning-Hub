
const express = require("express");
const cors = require("cors");

require("dotenv").config();
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const app = express();

app.use(cors());
app.use(express.json());
// Swagger API Documentation
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// Official recruitment sources
const SOURCES = [
  {
    id: "ssc",
    name: "Staff Selection Commission",
    level: "Central",
    state: null,
    type: "Live API",
    url: "https://ssc.gov.in/"
  },
  {
    id: "upsc",
    name: "Union Public Service Commission",
    level: "Central",
    state: null,
    type: "Official portal",
    url: "https://upsc.gov.in/recruitment/recruitment-advertisement"
  },
  {
    id: "mpsc",
    name: "Maharashtra Public Service Commission",
    level: "State",
    state: "Maharashtra",
    type: "Official portal",
    url: "https://mpsc.gov.in/adv_notification/8"
  },
  {
    id: "rrb",
    name: "Railway Recruitment Boards",
    level: "Central",
    state: null,
    type: "Official portal",
    url: "https://rrb.indianrailways.gov.in/"
  },
  {
    id: "ncs",
    name: "National Career Service",
    level: "Central",
    state: null,
    type: "Official portal",
    url: "https://www.ncs.gov.in/"
  }
];
/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Check backend health
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Backend is running successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: QA Learning Hub API is running!
 */
// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "QA Learning Hub API is running!"
  });
});
/**
 * @swagger
 * /api/sources:
 *   get:
 *     summary: Get official government recruitment sources
 *     tags: [Government Jobs]
 *     responses:
 *       200:
 *         description: List of official recruitment sources
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 sources:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       level:
 *                         type: string
 *                       url:
 *                         type: string
 *                         format: uri
 */
// List official sources
app.get("/api/sources", (req, res) => {
  res.json({
    success: true,
    sources: SOURCES
  });
});
/**
 * @swagger
 * /api/jobs:
 *   get:
 *     summary: Fetch government job notifications from SSC
 *     tags: [Government Jobs]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *     responses:
 *       200:
 *         description: Government job notifications fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 source:
 *                   type: string
 *                   example: SSC Official Website
 *                 count:
 *                   type: integer
 *                 currentPage:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *                 jobs:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       title:
 *                         type: string
 *                       department:
 *                         type: string
 *                       category:
 *                         type: string
 *                       notificationUrl:
 *                         type: string
 *                         format: uri
 *                       officialUrl:
 *                         type: string
 *                         format: uri
 *       502:
 *         description: Unable to fetch SSC notifications
 */
// Fetch live SSC notifications
app.get("/api/jobs", async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);

    const apiUrl = new URL(
      "https://ssc.gov.in/api/general-website/portal/notice-boards"
    );

    apiUrl.search = new URLSearchParams({
      page: String(page),
      limit: "25",
      contentType: "notice-boards",
      key: "createdAt",
      order: "DESC",
      isAttachment: "true",
      language: "english",
      attributes:
        "id,headline,examId,contentType,redirectUrl,startDate,endDate,language,createdAt"
    }).toString();

    const response = await fetch(apiUrl, {
      headers: {
        Accept: "application/json",
        "User-Agent": "QA-Learning-Hub/1.0"
      },
      signal: AbortSignal.timeout(15000)
    });

    if (!response.ok) {
      throw new Error(`SSC API returned status ${response.status}`);
    }

    const result = await response.json();

    if (!Array.isArray(result.data)) {
      throw new Error("Unexpected response from SSC API");
    }

    const jobs = result.data
      .filter((item) => {
        const title = (item.headline || "").toLowerCase();

        // Keep recruitment-related notices.
        return /recruitment|vacanc|advertisement|selection post|junior engineer|combined graduate|combined higher secondary|multi tasking|stenographer|constable|sub inspector|examination, 2026|examination, 2027/.test(title);
      })
      .map((item) => {
        const attachment = item.attachments?.[0];

        let notificationUrl = "";

        if (attachment?.path) {
          const filePath = attachment.path.replace(/\\/g, "/");

          notificationUrl = filePath.startsWith("http")
            ? filePath
            : `https://ssc.gov.in/api/attachment/${filePath.replace(/^\/+/, "")}`;
        }

        const publishedDate = item.createdAt || null;

        return {
          id: item.id,
          title: item.headline || "Untitled notification",
          department: "Staff Selection Commission",
          category: "Central Government",
          state: null,
          source: "SSC",
          publishedDate,
          applicationStart: item.startDate || null,
          applicationEnd: item.endDate || null,
          notificationUrl,
          officialUrl: "https://ssc.gov.in/",
          type: "Official notification"
        };
      });

    res.json({
      success: true,
      source: "SSC Official Website",
      count: jobs.length,
      currentPage: result.paginate?.currentPage || page,
      totalPages: result.paginate?.totalPage || 1,
      jobs
    });

  } catch (error) {
    console.error("Government Jobs API Error:", error.message);

    res.status(502).json({
      success: false,
      message: "Unable to fetch SSC notifications right now.",
      error: error.message
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});