pipeline {
  agent any

  tools { nodejs 'Node18' }

  environment {
    FORCE_COLOR = '1'
  }

  stages {
    stage('Checkout') {
      steps {
        git branch: 'main', url: 'https://github.com/akashjaura16/CoLA.git'
      }
    }

    stage('Install Dependencies') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Run Tests') {
      steps {
        sh 'npm test || true'
      }
    }

    stage('Coverage') {
      steps {
        sh 'npm run coverage || true'
        junit allowEmptyResults: true, testResults: "coverage/*.xml"
      }
    }

    stage('NPM Audit') {
      steps {
        sh 'npm audit --audit-level=low || true'
      }
    }

    stage('SonarCloud Analysis') {
      environment {
        SONAR_SERVER = 'https://sonarcloud.io'
      }
      steps {
        withCredentials([string(credentialsId: 'SONAR_TOKEN', variable: 'SONAR_TOKEN')]) {
          sh '''
            set -eux
            SCAN_VERSION="5.0.1.3006"
            wget -qO /tmp/sonar.zip "https://binaries.sonarsource.com/Distribution/sonar-scanner-cli/sonar-scanner-cli-${SCAN_VERSION}-linux-x64.zip" || curl -L -o /tmp/sonar.zip "https://binaries.sonarsource.com/Distribution/sonar-scanner-cli/sonar-scanner-cli-${SCAN_VERSION}-linux-x64.zip"
            rm -rf /tmp/sonar-scanner && mkdir -p /tmp/sonar-scanner
            unzip -q /tmp/sonar.zip -d /tmp/sonar-scanner
            export PATH="/tmp/sonar-scanner/sonar-scanner-${SCAN_VERSION}-linux-x64/bin:$PATH"
            sonar-scanner -Dsonar.login=$SONAR_TOKEN
          '''
        }
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'coverage/**, **/lcov.info', allowEmptyArchive: true
    }
  }
}
