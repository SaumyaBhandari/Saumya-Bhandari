// Each entry is a standalone project note. Keep the HTML here, beside its title
// and search description, so the builder can reuse the site header and footer.
export const engineering = [
  {
    path: 'software-development-nepal.html',
    label: 'Software development in Nepal',
    title: 'Software Development in Nepal | Saumya Bhandari',
    description: 'Software development in Kathmandu, Nepal. See how Saumya Bhandari builds Python APIs and background jobs for AI products with FastAPI, Redis and cloud services.',
    heading: 'Software development in Nepal',
    intro: 'I’m Saumya Bhandari, a software developer and AI engineer based in Kathmandu. I build the backends that turn a model into something people can use, from a room editor to a research assistant.',
    prompt: 'Which part of your product is slow or unreliable? A sample input, the expected result and a time limit make a useful starting point.',
    body: `
      <section id="backends">
        <h2>What happens after someone clicks “Generate”?</h2>
        <p>Imagine you have just asked a room editor to replace the floor. You close the laptop halfway through. A minute later you open it again. Is the image ready? Did the job fail? Will a second click charge you twice?</p>
        <p>These are backend questions. For <a href="career-snapshots.html#career-3">PadStyler</a>, I built a Python service with FastAPI, Redis for editing sessions and Amazon S3 for image delivery. The session keeps track of the room you are working on. A time-limited link lets the browser fetch the finished image directly from storage.</p>
        <p>In a different product, <a href="career-snapshots.html#career-1">Giles</a>, a research request can fan out into several model calls. I used Google Cloud Tasks to control dispatch and MongoDB to record progress through individual steps. When a job stalls, the record helps distinguish a call that was never sent from one that returned an unusable result.</p>
      </section>
      <section id="retries">
        <h2>A retry test for an AI API</h2>
        <p>Here’s a test I’d run on a new image service. Give the original request a stable identifier, then interrupt it at each of these points.</p>
        <dl class="trace">
          <dt>Before the reply</dt><dd>Submit the same edit twice. Both requests should lead to the same job.</dd>
          <dt>During processing</dt><dd>Stop a worker. Check that another can recover the job without overwriting a newer edit.</dd>
          <dt>After upload</dt><dd>Drop the connection before the final response. Reopen the editor and recover the saved image without running the model again.</dd>
        </dl>
        <p>One useful measurement is the number of paid model calls per finished edit. An API can respond quickly while quietly doing the same work twice.</p>
      </section>
      <section id="remote">
        <h2>Working remotely from Kathmandu</h2>
        <p>I studied computer science at Herald College Kathmandu and have worked with teams in Nepal and the UK. My time zone is Nepal Time (UTC+5:45). For a team coordinating across South Asia, a 10 am call in Kathmandu starts at 9:45 am in New Delhi and 10:15 am in Dhaka.</p>
        <p>For work across Asia or further afield, I like to agree on one example the team can replay. In the case of the room editor, that might be a photograph, the area to change and the window frame that must stay untouched. It gives the developer and the person reviewing the result the same definition of done.</p>
      </section>`
  },
  {
    path: 'rag-ai-agents.html',
    label: 'RAG and AI agents',
    title: 'RAG & AI Agent Development in Nepal | Saumya Bhandari',
    description: 'How Saumya Bhandari builds AI agents in Kathmandu, Nepal, with document retrieval, MCP tools and knowledge graphs for research and compliance reviews.',
    heading: 'RAG and AI agents for document research',
    intro: 'A research assistant needs to show where an answer came from. In my work on Giles, SelfCompl.ai and SignalDX, the difficult part was deciding which evidence belonged to the question.',
    prompt: 'What question does your team ask repeatedly? Share an anonymized example and what a well-supported answer would need to include.',
    body: `
      <section id="retrieval">
        <h2>When the right passage is in the wrong document</h2>
        <p>Suppose a reviewer asks whether an expense needed approval in March. The newest handbook says yes. The version that applied in March says no. Both paragraphs are excellent matches for the question. Only one answers it.</p>
        <p>In retrieval-augmented generation (RAG), a search step supplies evidence to a language model. For this example, I’d filter by the policy’s effective dates and the reviewer’s scope before comparing passages. The answer should include the section and version so a reviewer can check it. If the archive starts in April, the system should flag the gap.</p>
        <p>At <a href="career-snapshots.html#career-4">SelfCompl.ai</a>, I designed retrieval and review workflows for compliance audits. The pipeline used AWS Textract to read documents, Pinecone for vector search and PostgreSQL to keep structured records. Human feedback and audit trails were part of the design.</p>
      </section>
      <section id="agents">
        <h2>Giving agents a common subject</h2>
        <p>At <a href="career-snapshots.html#career-1">Giles</a>, I built tools using the Model Context Protocol (MCP) to search European health technology assessments. Different research agents could query different sources at the same time. They had to agree on the treatment being compared before their results could be combined.</p>
        <p>I separated the job of coordinating the search from the work of looking up individual sources. A queue regulates calls to the language model, and a record of each step makes it possible to inspect a partial run. The document pipeline uses Qdrant and can resume an interrupted import.</p>
      </section>
      <section id="graphs">
        <h2>When to use a knowledge graph</h2>
        <p>For <a href="career-snapshots.html#career-6">SignalDX</a>, a query could span a test, an indication and a coverage policy. I used Neo4j and Cypher to follow the relationships between them. This is a use case for graph-based retrieval, or GraphRAG.</p>
        <dl class="trace">
          <dt>Passage search</dt><dd>Find the paragraph that describes an exception, even when the question uses different words.</dd>
          <dt>Graph traversal</dt><dd>Follow the links from a specific code to a related policy and its conditions.</dd>
          <dt>Review</dt><dd>Open the source behind each claim. Flag any missing link or conflicting version for a person to resolve.</dd>
        </dl>
        <p>To evaluate an assistant, I’d score whether it found the right source separately from whether its final answer stayed faithful to that source. That distinction tells me which part to fix first.</p>
      </section>`
  },
  {
    path: 'computer-vision.html',
    label: 'Computer vision',
    title: 'Computer Vision Engineer in Nepal | Saumya Bhandari',
    description: 'Explore Saumya Bhandari’s computer vision projects, from ball tracking on iOS with Core ML to image segmentation and virtual staging for real estate.',
    heading: 'Computer vision on the court and in the living room',
    intro: 'I’m a computer vision engineer in Kathmandu, Nepal. Two of my projects start with a photograph and a deceptively simple question. Where does the court end? Where does the wall begin?',
    image: 'Images/optimized/pointref.webp',
    imageAlt: 'PointRef tracking a doubles pickleball rally on an indoor court',
    body: `
      <section id="tracking">
        <h2>Was the ball in?</h2>
        <p>Freeze a video of a pickleball rally just before the bounce. The ball may appear to be over the sideline. It is still in the air, though, and the camera is looking at the court from an angle. Mapping the ball straight onto the floor at that moment gives the wrong location.</p>
        <figure><img src="Images/optimized/pointref.webp" width="1200" height="680" alt="Player poses and an in-bounds call over a doubles pickleball rally"><figcaption>PointRef · The camera view, player tracking and an on-court call.</figcaption></figure>
        <p>As a computer vision advisor to <a href="career-snapshots.html#career-2">PointRef</a>, I worked on camera calibration, custom YOLO detectors and ball tracking. I estimated the camera’s pose using known points on the court, which measures 20 by 44 feet. A homography then maps points on the playing surface into court coordinates.</p>
        <p>Timing matters as much as geometry. I fitted short segments of the ball’s trajectory and looked for a reversal in vertical motion. A paddle strike can produce a similar change, so the algorithm also needed to reject paddle contacts. I converted the PyTorch models to Core ML for inference in the Swift iOS app.</p>
      </section>
      <section id="staging">
        <h2>Can you furnish a room without moving a window?</h2>
        <figure><img src="Images/optimized/staging.webp" width="1200" height="417" alt="The same room before and after virtual staging, with the window frames and ceiling intact" loading="lazy"><figcaption>PadStyler · Compare the window frames and the edges of the ceiling across the two images.</figcaption></figure>
        <p>For <a href="career-snapshots.html#career-3">PadStyler</a>, I combined SegFormer segmentation, YOLO object detection and MiDaS depth estimates. Together these gave the image generator a mask of the area it could change.</p>
        <p>For a wall repaint, for example, start with the wall mask and subtract the window frames, trim and objects in front of it. A small error around a narrow strip of molding can spoil the result even if the model labels nearly every pixel correctly.</p>
      </section>
      <section id="testing">
        <h2>What I’d measure first</h2>
        <p>For a tracking system, I’d separate the timing error at the bounce from the distance error on the court and check rallies near the line. For a room editor, I’d compare the original and generated pixels just outside the edit mask. Both tests focus on the boundary where a small error matters to the person using the product.</p>
      </section>`,
    prompt: 'What must the camera detect, and where will the model run? A description of a difficult frame is a good place to begin.'
  },
  {
    path: 'voice-ai.html',
    label: 'Voice AI',
    title: 'Voice AI Developer in Nepal | Saumya Bhandari',
    description: 'Inside a voice AI receptionist built with Twilio, WebSockets and FastAPI. Saumya Bhandari explains response time, call isolation and calendar booking.',
    heading: 'Building a voice AI receptionist',
    intro: 'The most interesting part of a booking call is the moment someone changes their mind. At Ordaana I built the software connecting live phone audio, a voice model and the systems that record the appointment.',
    prompt: 'What should happen when a caller changes their mind? A fictional call transcript helps define which steps the assistant can handle and when a person should take over.',
    body: `
      <section id="call">
        <h2>One correction, two different actions</h2>
        <p>Consider this short example of a booking call. Assume the caller has already chosen a service. Their first question gives the assistant enough information to search. It still needs the caller’s agreement before it can book.</p>
        <dl class="trace dialogue">
          <dt>Caller</dt><dd>“Do you have anything on Friday afternoon?”</dd>
          <dt>Assistant</dt><dd>“There’s a slot at three. Would you like me to book it?”</dd>
          <dt>Caller</dt><dd>“Actually, could we do Monday instead?”</dd>
        </dl>
        <p>If Friday’s search returns late, it mustn’t replace Monday’s options. A useful way to test this is to delay one calendar response deliberately and check which slot the assistant offers. Repeat the test after a reconnect and check the calendar for duplicate reservations.</p>
      </section>
      <section id="audio">
        <h2>Getting the first reply back quickly</h2>
        <p>For the Ordaana pilot, I connected Twilio and the voice model through a FastAPI service. A full-duplex WebSocket carried audio in both directions. Commands that arrived before speech began could wait in a queue, and the service loaded the right business context for each call.</p>
        <p>The first response took <strong>400–800 milliseconds</strong> in this implementation. That figure, recorded in my <a href="cv.pdf">engineering CV</a>, measures the first reply. A calendar lookup and a confirmed booking have their own timing.</p>
      </section>
      <section id="sessions">
        <h2>Keeping two conversations separate</h2>
        <p>I built session isolation, structured lead capture and calendar integrations with Google Calendar and Cal.com. SQLite and SQLModel stored conversation state so a session could resume. Each caller’s details and selected appointment belong to that session.</p>
        <p>A test I like is to run two fictional calls at once, both asking for the same slot. Give the callers different names and change the day on just one call. Check the spoken confirmation, the calendar entry and the saved record together. A fluent transcript alone can hide an incorrect booking.</p>
        <p>For another example of work that must survive a retry, see <a href="software-development-nepal.html#retries">how I test a background job</a>.</p>
      </section>`
  }
];
