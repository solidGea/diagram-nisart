module.exports = {
  apps: [
    {
      name: 'diagram-nisart',
      cwd: '/home/www/diagram.nisart.my.id/frontend',
      script: 'npm',
      args: 'run start',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production',
        PORT: 3027
      },
      error_file: '/home/www/diagram.nisart.my.id/logs/error.log',
      out_file: '/home/www/diagram.nisart.my.id/logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      time: true
    }
  ]
};
