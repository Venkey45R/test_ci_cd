pipeline {
    agent any

    triggers {
        pollSCM('H/2 * * * *')
    }

    environment {
        IMAGE_NAME = "venki45r/nodejs-cicd"
    }

    environment {
        IMAGE_NAME = "venki45r/nodejs-cicd"
        PATH = "C:\\Program Files\\nodejs;${env.PATH}"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Test') {
            steps {
                bat 'node -v'
                bat 'npm ci'
                bat 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t %IMAGE_NAME%:latest -t %IMAGE_NAME%:%BUILD_NUMBER% .'
            }
        }

        stage('Push Image') {
            when {
                expression { env.GIT_BRANCH in ['origin/main', 'main'] }
            }
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhubid',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )
                ]) {
                    bat '''
                        @echo off
                        echo %DOCKER_PASS%| docker login -u "%DOCKER_USER%" --password-stdin
                        if errorlevel 1 exit /b 1
                        docker push %IMAGE_NAME%:latest
                        if errorlevel 1 exit /b 1
                        docker push %IMAGE_NAME%:%BUILD_NUMBER%
                        if errorlevel 1 exit /b 1
                    '''
                }
            }
        }

        stage('Deploy to Render') {
            when {
                expression { env.GIT_BRANCH in ['origin/main', 'main'] }
            }
            steps {
                withCredentials([
                    string(credentialsId: 'render-deploy-hook', variable: 'RENDER_DEPLOY_HOOK')
                ]) {
                    bat '''
                        @echo off
                        curl.exe --fail --silent --show-error -X POST "%RENDER_DEPLOY_HOOK%"
                        if errorlevel 1 exit /b 1
                        echo Render deployment triggered.
                    '''
                }
            }
        }
    }

    post {
        always {
            bat 'docker logout'
        }
        success {
            echo 'CI/CD pipeline completed successfully!'
        }
        failure {
            echo 'CI/CD pipeline failed. Check the failed stage.'
        }
    }
}
