import { useState } from "react";
import axios from "axios";
import {
Button,
Input,
Tooltip,
} from "antd";
import {
SendOutlined,
CloseOutlined,
QuestionOutlined,
FileTextOutlined,
VideoCameraOutlined,
FormOutlined,
MessageOutlined,
ExportOutlined,
RobotOutlined,
} from "@ant-design/icons";
import "./App.css";

const examples = [
"How do I add a spouse or child?",
"Add a second spouse (re-marriage)",
"See the tree from someone else's point of view",
"Export my tree as an image",
];

const referenceIcons = {
help: <FileTextOutlined />,
video: <VideoCameraOutlined />,
blog: <FormOutlined />,
discussion: <MessageOutlined />,
};

const referenceLabels = {
help: "Help",
video: "Video",
blog: "Blog",
discussion: "Discussion",
};

const referenceClasses = {
help: "t-help",
video: "t-video",
blog: "t-blog",
discussion: "t-discuss",
};

function AssistantAvatar({ small = false }) {
return (
<div className={small ? "a-av" : "bot"}>
✦
</div>
);
}

function ReferenceCard({ type, title, why, url }) {
  const referenceType = type || "help";

  return (
    <a
      className="ref"
      href={url || "#"}
      target="_blank"
      rel="noreferrer"
    >
      <span className={`tico t-${referenceType}`}>
        {referenceIcons[referenceType] || <FileTextOutlined />}
      </span>

      <div className="rc">
        <div className="rt">
          <span className={`tag t-${referenceType}`}>
            {referenceLabels[referenceType] || "Resource"}
          </span>
        </div>

        <div className="name">{title}</div>

        <div className="why">{why}</div>
      </div>

      <ExportOutlined className="go" />
    </a>
  );
}

function ProductBackground() {
return (
<div className="stage">
<div className="topnav">
<div className="brand">
<span className="mark">🌳</span>
Famroot
</div>

    <div className="navlinks">
      <span className="on">Family Tree</span>
      <span>Moments</span>
      <span>Vault</span>
      <span>Network</span>
      <span>Community</span>
    </div>

    <div className="spacer" />
    <div className="avatar" />
  </div>

  <div className="pagehead">Your Family Tree</div>
  <div className="pagesub">4 generations · 38 people</div>

  <div className="treewrap">
    <svg viewBox="0 0 560 320" width="100%" height="300" fill="none">
      <g stroke="var(--primary)" strokeWidth="2" opacity=".5">
        <path d="M280 60 V110 M170 110 H390 M170 110 V150 M390 110 V150 M110 200 H230 M110 200 V235 M230 200 V235 M330 200 H450 M330 200 V235 M450 200 V235 M170 150 V200 M390 150 V200" />
      </g>

      <g>
        <circle cx="280" cy="45" r="17" fill="var(--discuss-bg)" stroke="var(--primary)" strokeWidth="2" />
        <circle cx="170" cy="175" r="15" fill="var(--surface-2)" stroke="var(--primary)" strokeWidth="2" />
        <circle cx="390" cy="175" r="15" fill="var(--surface-2)" stroke="var(--primary)" strokeWidth="2" />
        <circle cx="110" cy="250" r="13" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
        <circle cx="230" cy="250" r="13" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
        <circle cx="330" cy="250" r="13" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
        <circle cx="450" cy="250" r="13" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
      </g>
    </svg>
  </div>

  <div className="glass" />
</div>

);
}

function EmptyState({ onExample }) {
return (
<div className="greet">
<h2>Hi! How can I help with your family tree?</h2>

  <p>
    Ask in your own words — I'll answer and point you to the
    right help, video, or discussion.
  </p>

  <div className="chips">
    {examples.map((example) => (
      <button
        className="chip"
        key={example}
        onClick={() => onExample(example)}
      >
        <QuestionOutlined className="q" />
        {example}
      </button>
    ))}
  </div>
</div>

);
}

function AnsweredState() {
const references = [
{
type: "help",
title: "Add a second (or later) spouse",
why: "How multi-spouse works, step by step",
url: "/help/connects/multiple-spouses",
},
{
type: "video",
title: "Recording a second marriage",
why: "Watch a second spouse added in Edit Family",
url: "#",
},
{
type: "discussion",
title: "Add my dad's second wife without losing my mum",
why: "A family walks through the same case",
url: "#",
},
];

return (
<>
<div className="msg-user">
How do I add my grandfather's second wife to the tree?
</div>

  <div className="a-row">
    <AssistantAvatar small />

    <div className="a-body">
      <div className="answer">
        <p>
          In Famroot a person can have more than one spouse. In
          <span className="em"> Edit Family</span>, use the
          <span className="em"> Add Spouse</span> node on your
          grandfather again to add his second wife. The tree draws
          both marriages with multiple-spouse connections.
        </p>

        <p>
          You can connect the children under the spouse they belong
          to, so half-siblings group correctly. Adding a second
          spouse never removes the first.
        </p>
      </div>

      <div className="reflabel">Learn more · 3 sources</div>

      <div className="refs">
        {references.map((reference) => (
          <ReferenceCard key={reference.title} {...reference} />
        ))}
      </div>

      <div className="feedback">
        Was this helpful?
        <button className="fbtn" aria-label="Helpful">👍</button>
        <button className="fbtn" aria-label="Not helpful">👎</button>
      </div>
    </div>
  </div>
</>

);
}

function NoMatchState() {
return (
<>
<div className="msg-user">
Can I sync Famroot with my company's payroll system?
</div>

  <div className="a-row">
    <AssistantAvatar small />

    <div className="a-body">
      <div className="nomatch">
        <p>
          I couldn't find anything about that in Famroot's help yet,
          so I don't want to guess. This may be something we don't
          support today.
        </p>

        <p className="nomatch-sub">
          You could ask the community — another family may have
          tried it.
        </p>

        <button className="ghost-btn">
          <MessageOutlined />
          Ask the community
        </button>
      </div>
    </div>
  </div>
</>

);
}

function App() {
const [messages, setMessages] = useState([]);
const [question, setQuestion] = useState("");
const [loading, setLoading] = useState(false);
const [pageContext, setPageContext] = useState("edit-family");
const [isOpen, setIsOpen] = useState(true);
const [showAnswered, setShowAnswered] = useState(false);
const [showNoMatch, setShowNoMatch] = useState(false);

const sendMessage = async (text = question) => {
  const userQuestion = text.trim();

  if (!userQuestion || loading) return;

  setMessages((previous) => [
    ...previous,
    { role: "user", content: userQuestion },
  ]);

  setQuestion("");
  setLoading(true);
  setShowAnswered(false);
  setShowNoMatch(false);

  try {
    const response = await axios.post(
      "http://localhost:8080/api/ask",
      {
        question: userQuestion,
        pageContext: pageContext,
      }
    );

    const data = response.data;

    setMessages((previous) => [
      ...previous,
      {
        role: "assistant",
        content: data.answer,
        references: data.references || [],
        grounded: data.grounded,
      },
    ]);

  } catch (error) {
    console.error("Famie API error:", error);

    setMessages((previous) => [
      ...previous,
      {
        role: "assistant",
        content:
          "Sorry, I couldn't connect to Famie's backend. Please try again.",
        references: [],
        grounded: false,
      },
    ]);
  } finally {
    setLoading(false);
  }
};

const handleExample = (example) => {
sendMessage(example);
};

const resetChat = () => {
setMessages([]);
setQuestion("");
setShowAnswered(false);
setShowNoMatch(false);
};

const renderConversation = () => {
if (showAnswered) return <AnsweredState />;
if (showNoMatch) return <NoMatchState />;

if (messages.length === 0) {
  return <EmptyState onExample={handleExample} />;
}

return (
  <>
    {messages.map((message, index) => (
      message.role === "user" ? (
        <div className="msg-user" key={index}>
          {message.content}
        </div>
      ) : (
        <div className="a-row" key={index}>
          <AssistantAvatar small />
          <div className="a-body">
  <div className="answer">
    <p>{message.content}</p>
  </div>

  {message.references?.length > 0 && (
    <>
      <div className="reflabel">
        Learn more · {message.references.length} sources
      </div>

      <div className="refs">
        {message.references.map((reference, refIndex) => (
          <ReferenceCard
            key={`${reference.url}-${refIndex}`}
            {...reference}
          />
        ))}
      </div>
    </>
  )}
</div>
        </div>
      )
    ))}

    {loading && (
      <div className="a-row">
        <AssistantAvatar small />
        <div className="typing">Famie is thinking...</div>
      </div>
    )}
  </>
);

};

return (
<main className="wrap">
<div className="eyebrow">Famroot · Community & Learn</div>

  <h1 className="title">
    Smart Help Assistant — reference mockup
  </h1>

  <p className="sub">
    A grounded, in-product help bot: ask in plain language, get a
    short answer plus up to three or four cited resources. Shown
    docked inside the app. This is a visual reference, not a pixel
    spec — candidates own the final design.
  </p>

  <div className="toolbar">
    <div className="seg">
      <button
        className={showAnswered ? "selected" : ""}
        onClick={() => {
          resetChat();
          setShowAnswered(true);
          setShowNoMatch(false);
        }}
      >
        Answered
      </button>

      <button
        className={!showAnswered && !showNoMatch && messages.length === 0 ? "selected" : ""}
        onClick={() => {
          resetChat();
        }}
      >
        Empty state
      </button>

      <button
        className={showNoMatch ? "selected" : ""}
        onClick={() => {
          resetChat();
          setShowNoMatch(true);
          setShowAnswered(false);
        }}
      >
        No match
      </button>
    </div>

    <span className="hint">
      Tip: in the empty state, the example questions are clickable.
    </span>
  </div>

  <div className="frame">
    <div className="chrome">
      <div className="dots">
        <i /><i /><i />
      </div>
      <div className="addr">
        🔒 app.famroot.com/<b>tree</b>
      </div>
    </div>

    <div className="app">
      <ProductBackground />

      {isOpen && (
        <section className="dock">
          <header className="dock-head">
            <AssistantAvatar />

            <div className="bot-meta">
              <b>Ask Famroot</b>
              <span className="status">
                <i /> Help assistant
              </span>
            </div>

            <span className="ctx">
              On&nbsp;
              <b>
                {pageContext === "edit-family"
                  ? "Family Tree"
                  : pageContext}
              </b>
            </span>

            <Tooltip title="Close assistant">
              <button
                className="ico"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
              >
                <CloseOutlined />
              </button>
            </Tooltip>
          </header>

          <div className="conv">
            {renderConversation()}
          </div>

          <footer className="composer">
            <div className="inputrow">
              <Input
                variant="borderless"
                placeholder="Ask anything about Famroot…"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                onPressEnter={() => sendMessage()}
                disabled={loading}
              />

              <Button
                className="send"
                type="primary"
                icon={<SendOutlined />}
                onClick={() => sendMessage()}
                disabled={!question.trim() || loading}
                aria-label="Send message"
              />
            </div>

            <div className="foot">
              Answers come only from Famroot's help, blogs, videos
              &amp; community.
            </div>
          </footer>
        </section>
      )}

      {!isOpen && (
        <button
          className="reopen"
          onClick={() => setIsOpen(true)}
        >
          <RobotOutlined /> Ask Famroot
        </button>
      )}
    </div>
  </div>
</main>

);
}

export default App;