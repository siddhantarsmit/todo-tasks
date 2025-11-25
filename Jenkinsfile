pipeline {
agent any


environment {
IMAGE_NAME = "task-api"
IMAGE_TAG = "${env.BUILD_NUMBER ?: 'local'}"
}


stages {
stage('Checkout') {
steps {
checkout scm
}
}


stage('Install') {
steps {
sh 'npm ci'
}
}


stage('Test') {
steps {
sh 'npm test'
}
}


stage('Build Docker Image') {
steps {
script {
sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
}
}
}


// Optionally: push image / deploy
// stage('Push & Deploy') { ... }
}


post {
always {
junit allowEmptyResults: true, testResults: '**/jest-junit.xml'
archiveArtifacts allowEmptyArchive: true, artifacts: 'coverage/**'
}
}
}