// Example backend function (pseudo)
// This would normally run in Azure Functions
module.exports = async function (context, req) {
  const tutorId = req.body.tutorId;
  const studentId = req.body.studentId;
  const roomName = "PeerTut_" + Math.random().toString(36).substring(7);
  const joinUrl = process.env.FRONTEND_BASE_URL + "/video.html?room=" + roomName;
  context.res = {
    status: 200,
    body: { tutorId, studentId, roomName, joinUrl }
  };
};
