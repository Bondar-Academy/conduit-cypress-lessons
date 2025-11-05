const { defineConfig } = require("cypress");

module.exports = defineConfig({

  env: {
    username: 'cyuser@qqq.com',
    password: 'Welcome12345',
    apiUrl: 'https://conduit-api.bondaracademy.com/api'
  },
  
  e2e: {
    baseUrl: 'https://conduit.bondaracademy.com/',
    setupNodeEvents(on, config) {
      config.env.username = process.env.USER_NAME,
      config.env.password = process.env.PASSWORD
      return config
    },

    retries: {
      openMode: 0,
      runMode: 1
    }
  },
  viewportWidth: 1280,
  viewportHeight: 720
});
