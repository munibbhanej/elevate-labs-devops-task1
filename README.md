# Elevate Labs DevOps Internship - Task 1

## Automate Code Deployment Using CI/CD Pipeline (GitHub Actions)

### Overview
This project sets up an automated CI/CD pipeline using GitHub Actions for a sample Node.js web application, containerizes it with Docker, and pushes the image to DockerHub on every push to `main`.

### Tech Stack
- **Node.js (Express)** - Sample web application
- **Docker & DockerHub** - Containerization and image registry ([munibbhanej/nodejs-demo-app](https://hub.docker.com/r/munibbhanej/nodejs-demo-app))
- **GitHub Actions** - CI/CD automation (`.github/workflows/main.yml`)

### Pipeline Workflow
1. **Trigger:** Runs automatically on `push` to the `main` branch.
2. **Test Job (`test`):** Checks out code, sets up Node.js 20, installs dependencies, and runs `npm test`.
3. **Build & Push Job (`build-and-push`):** Runs after `test` passes, logs into DockerHub using GitHub Secrets (`DOCKER_USERNAME`, `DOCKER_PASSWORD`), builds the Docker image, and pushes `latest` and commit SHA tags to DockerHub.

### Local Run
```bash
npm install
npm test
npm start
```

### Screenshots

#### 1. GitHub Actions CI/CD Pipeline
![GitHub Actions Pipeline](screenshots/github-actions.png)

#### 2. DockerHub Repository & Pushed Image Tags
![DockerHub Image](screenshots/dockerhub-image.png)

#### 3. Local Application Output (`http://localhost:3000`)
![Local App Running](screenshots/local-app.png)
