pipeline {
    agent any

    environment {
        LEVEL_CI_TOKEN = credentials('level-ci-token')
        CLOUDSMITH_TOKEN = credentials('cloudsmith-token')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npm install'
                        sh 'npx playwright install chromium --with-deps'
                    } else {
                        bat 'npm install'
                        bat 'npx playwright install chromium'
                    }
                }
            }
        }

        stage('Scan pages') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npm test'
                    } else {
                        bat 'npm test'
                    }
                }
            }
        }

        stage('Upload to Level CI') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'node scripts/upload-level-ci.js'
                    } else {
                        bat 'node scripts/upload-level-ci.js'
                    }
                }
            }
        }
    }
}
