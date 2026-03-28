// ============================================================
//  JENKINSFILE – Pipeline declarativo CI/CD
//  Compatible con Jenkins 2.387+ y Blue Ocean
// ============================================================
pipeline {
    agent any

    environment {
        NODE_VERSION  = '20'
        APP_NAME      = 'react-vite-template'
        DIST_DIR      = 'dist'
        // Credenciales configuradas en Jenkins > Credentials
        DEPLOY_SERVER = credentials('DEPLOY_SERVER_HOST')
        DEPLOY_USER   = credentials('DEPLOY_SERVER_USER')
        SSH_KEY       = credentials('DEPLOY_SSH_KEY')
    }

    tools {
        nodejs "${NODE_VERSION}"
    }

    stages {

        stage('📥 Checkout') {
            steps {
                cleanWs()
                checkout scm
                echo "✅ Código clonado – rama: ${env.BRANCH_NAME}"
            }
        }

        stage('📦 Instalar dependencias') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'npm ci'
            }
        }

        stage('🔍 Lint') {
            steps {
                sh 'npm run lint'
            }
            post {
                failure {
                    echo '❌ Lint falló. Revisa los errores de código.'
                }
            }
        }

        stage('🧪 Tests') {
            steps {
                echo '⚠️ Descomenta cuando agregues pruebas unitarias'
                // sh 'npm test -- --run --reporter=junit --outputFile=test-results.xml'
            }
            // post {
            //     always {
            //         junit 'test-results.xml'
            //     }
            // }
        }

        stage('🏗️ Build') {
            steps {
                withCredentials([
                    string(credentialsId: 'VITE_API_BASE_URL',           variable: 'VITE_API_BASE_URL'),
                    string(credentialsId: 'VITE_OAUTH_GOOGLE_CLIENT_ID', variable: 'VITE_OAUTH_GOOGLE_CLIENT_ID'),
                    string(credentialsId: 'VITE_OAUTH_GITHUB_CLIENT_ID', variable: 'VITE_OAUTH_GITHUB_CLIENT_ID'),
                ]) {
                    sh '''
                        export VITE_API_BASE_URL=$VITE_API_BASE_URL
                        export VITE_OAUTH_GOOGLE_CLIENT_ID=$VITE_OAUTH_GOOGLE_CLIENT_ID
                        export VITE_OAUTH_GITHUB_CLIENT_ID=$VITE_OAUTH_GITHUB_CLIENT_ID
                        npm run build
                    '''
                }
                archiveArtifacts artifacts: "${DIST_DIR}/**", fingerprint: true
                echo "✅ Build exitoso en ${DIST_DIR}/"
            }
        }

        stage('🚀 Deploy') {
            parallel {

                stage('☁️ Deploy Azure (main)') {
                    when {
                        branch 'main'
                    }
                    steps {
                        withCredentials([string(credentialsId: 'AZURE_STATIC_WEB_APPS_TOKEN', variable: 'AZURE_TOKEN')]) {
                            sh '''
                                npm install -g @azure/static-web-apps-cli
                                swa deploy ${DIST_DIR} \
                                    --env production \
                                    --deployment-token $AZURE_TOKEN
                            '''
                        }
                    }
                }

                stage('☁️ Deploy AWS (main)') {
                    when {
                        branch 'main'
                    }
                    steps {
                        withCredentials([
                            string(credentialsId: 'AWS_ACCESS_KEY_ID',     variable: 'AWS_ACCESS_KEY_ID'),
                            string(credentialsId: 'AWS_SECRET_ACCESS_KEY',  variable: 'AWS_SECRET_ACCESS_KEY'),
                            string(credentialsId: 'AWS_S3_BUCKET',          variable: 'AWS_S3_BUCKET'),
                            string(credentialsId: 'AWS_CLOUDFRONT_ID',      variable: 'AWS_CLOUDFRONT_ID'),
                        ]) {
                            sh '''
                                export AWS_ACCESS_KEY_ID=$AWS_ACCESS_KEY_ID
                                export AWS_SECRET_ACCESS_KEY=$AWS_SECRET_ACCESS_KEY
                                export AWS_DEFAULT_REGION=us-east-1
                                aws s3 sync ${DIST_DIR}/ s3://$AWS_S3_BUCKET --delete
                                aws cloudfront create-invalidation \
                                    --distribution-id $AWS_CLOUDFRONT_ID \
                                    --paths "/*"
                            '''
                        }
                    }
                }

                stage('🖥️ Deploy On-Premise (develop)') {
                    when {
                        branch 'develop'
                    }
                    steps {
                        withCredentials([sshUserPrivateKey(
                            credentialsId:    'DEPLOY_SSH_KEY',
                            keyFileVariable:  'SSH_KEY_FILE',
                            usernameVariable: 'DEPLOY_USER_NAME'
                        )]) {
                            sh '''
                                rsync -rlgoDzvc --delete \
                                    -e "ssh -i $SSH_KEY_FILE -o StrictHostKeyChecking=no" \
                                    ${DIST_DIR}/ \
                                    $DEPLOY_USER_NAME@$DEPLOY_SERVER:/var/www/$APP_NAME/
                            '''
                        }
                    }
                }
            }
        }
    }

    post {
        success {
            echo "✅ Pipeline completado exitosamente – ${env.BUILD_URL}"
        }
        failure {
            echo "❌ Pipeline falló – revisa los logs: ${env.BUILD_URL}"
            // Agrega notificación por email o Slack aquí
            // mail to: 'devops@empresa.com', subject: "Pipeline FAILED: ${env.JOB_NAME}"
        }
        always {
            cleanWs()
        }
    }
}
