<<<<<<< HEAD
Famie Smart Help Assistant
=======
#Famie Smart Help Assistant
>>>>>>> d3ced73eac4cabb72c356d2da6307eade3e2aae1

A context-aware Smart Help Assistant designed to help users find relevant information and guidance from Famroot's help documentation.

The application uses a React frontend and a Java Spring Boot backend. It retrieves relevant information from a structured knowledge corpus and provides answers with supporting references.

<<<<<<< HEAD
Features
=======
#Features
>>>>>>> d3ced73eac4cabb72c356d2da6307eade3e2aae1

- Natural-language question input.
- Corpus-based information retrieval.
- Context-aware question handling.
- Relevant help-document references.
- Source-grounded responses.
- No-answer handling for unsupported questions.
- Simple and responsive user interface.

<<<<<<< HEAD
Technology Stack
=======
#Technology Stack
>>>>>>> d3ced73eac4cabb72c356d2da6307eade3e2aae1

Component| Technology
Frontend| React 18
Build Tool| Vite
UI Framework| Ant Design 5
HTTP Client| Axios
Backend| Java 25
Backend Framework| Spring Boot 4.0.1
Build Tool| Maven
JSON Processing| Jackson
Knowledge Base| JSON

<<<<<<< HEAD
Project Structure
=======
#Project Structure
>>>>>>> d3ced73eac4cabb72c356d2da6307eade3e2aae1

Famie-smart-help-assistant/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/famroot/famie/
│   │       │   ├── AskController.java
│   │       │   ├── AskRequest.java
│   │       │   ├── AskResponse.java
│   │       │   ├── CorpusService.java
│   │       │   ├── FamieApplication.java
│   │       │   ├── JacksonConfig.java
│   │       │   ├── ReferenceResponse.java
│   │       │   └── RetrievalService.java
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── data/
│   └── corpus.json
│
├── documentation/
│
├── README.md
├── NOTES.md
├── EVALUATION.md
└── .gitignore

<<<<<<< HEAD
Prerequisites
=======
#Prerequisites
>>>>>>> d3ced73eac4cabb72c356d2da6307eade3e2aae1

Install the following before running the application:

- Java Development Kit (JDK) 25
- Maven (or use the Maven Wrapper if provided)
- Node.js and npm
- Git

<<<<<<< HEAD
Verify the installations:
=======
#Verify the installations:
>>>>>>> d3ced73eac4cabb72c356d2da6307eade3e2aae1

java -version
mvn -version
node -version
npm -version

<<<<<<< HEAD
Getting Started
=======
#Getting Started
>>>>>>> d3ced73eac4cabb72c356d2da6307eade3e2aae1

1. Clone the Repository

git clone https://github.com/MuthuKumarme/Famie-smart-help-assistant.git

cd Famie-smart-help-assistant

2. Backend Setup

Navigate to the backend directory:

cd backend

Build the application:

mvn clean package

Run the Spring Boot application:

mvn spring-boot:run

The backend uses the configuration defined in:

backend/src/main/resources/application.properties

Check that the application starts successfully before proceeding.

3. Frontend Setup

Open another terminal from the project root:

cd frontend

Install dependencies:

npm install

Start the development server:

npm run dev

Vite will display the local development URL in the terminal, usually:

http://localhost:5173

Open that address in your browser.

4. Build the Frontend

To create a production build:

cd frontend
npm run build

To run the frontend lint checks:

npm run lint

Backend Configuration

The backend configuration is maintained in:

backend/src/main/resources/application.properties

Ensure the configured corpus path points to the project's "data/corpus.json" file.

Run the backend and frontend in separate terminals.

Knowledge Base

The assistant uses a structured JSON knowledge corpus:

data/corpus.json

The corpus contains 33 resources covering Famroot help content, including:

- Family tree management.
- Adding family members.
- Managing relationships.
- Profile information.
- Adoption relationships.
- Other documented help topics.

Each resource contains information such as:

- Resource ID.
- Title.
- URL.
- Tags.
- Feature.
- Context.
- Content.
- Related resource links.

The retrieval component uses this knowledge source to identify relevant documentation for user questions.

API

The backend exposes the question-answering functionality through "AskController.java".

The request and response models are defined in:

AskRequest.java
AskResponse.java
ReferenceResponse.java

The exact endpoint, request fields and response structure should be taken from the backend implementation.

LLM and API Keys

This implementation uses corpus-based retrieval.

No external LLM provider or LLM API key is required for the retrieval workflow.

Do not commit API keys, passwords, or other secrets to the repository.

If external API integration is introduced in the future, credentials should be configured through environment variables rather than hardcoded in source files.

Grounding and Reliability

The assistant is designed to answer using the available help documentation.

Its intended behaviour is to:

1. Identify relevant knowledge-base resources.
2. Retrieve supporting information.
3. Return references associated with the retrieved resources.
4. Avoid presenting unsupported information as documented fact.
5. Return a no-answer response when the corpus does not provide sufficient information.

Documentation

Additional project documentation:

- "NOTES.md" – Retrieval design, grounding strategy and limitations.
- "EVALUATION.md" – Sample questions and evaluation results.

Limitations

- Answer quality depends on the completeness of the knowledge corpus.
- Information outside the available documentation cannot be reliably answered.
- New help topics require corresponding knowledge-base updates.
- Retrieval quality depends on the matching and ranking implementation.

Future Improvements

- Improved semantic retrieval.
- More comprehensive synonym handling.
- Expanded evaluation datasets.
- Retrieval performance monitoring.
- Additional help-document coverage.
- Automated regression testing.

Repository

GitHub:

https://github.com/MuthuKumarme/Famie-smart-help-assistant

Author

MuthuKumar
