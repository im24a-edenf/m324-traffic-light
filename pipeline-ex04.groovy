pipeline {
    agent any

    tools {
        // name of the NodeJS installation in Manage Jenkins > Tools
        nodejs 'nodejs'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/im24a-edenf/m324-traffic-light.git'
            }
        }
        stage('Install') {
            steps {
                sh 'node -v'
                sh 'npm -v'
                sh 'npm install'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
    }
}
