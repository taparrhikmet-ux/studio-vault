#!/usr/bin/env ruby
require 'socket'

PORT = (ENV['PORT'] || 4173).to_i
ROOT = File.expand_path(__dir__)

MIME_TYPES = {
  '.html' => 'text/html; charset=utf-8',
  '.css'  => 'text/css; charset=utf-8',
  '.js'   => 'application/javascript; charset=utf-8',
  '.json' => 'application/json; charset=utf-8',
  '.png'  => 'image/png',
  '.jpg'  => 'image/jpeg',
  '.jpeg' => 'image/jpeg',
  '.svg'  => 'image/svg+xml',
  '.ico'  => 'image/x-icon'
}.freeze

server = TCPServer.new('0.0.0.0', PORT)
puts "StudioVault serving #{ROOT} on http://localhost:#{PORT} (and LAN 0.0.0.0:#{PORT})"
STDOUT.flush

loop do
  client = server.accept
  Thread.new(client) do |sock|
    begin
      request_line = sock.gets
      next unless request_line

      method, raw_path, = request_line.split(' ')
      while (line = sock.gets) && line != "\r\n"; end

      path = raw_path.to_s.split('?').first
      path = '/index.html' if path == '/' || path.empty?
      clean = File.expand_path(File.join(ROOT, path))

      if clean.start_with?(ROOT) && File.file?(clean) && %w[GET HEAD].include?(method)
        ext = File.extname(clean).downcase
        mime = MIME_TYPES[ext] || 'application/octet-stream'
        body = File.binread(clean)
        sock.print "HTTP/1.1 200 OK\r\n" \
                   "Content-Type: #{mime}\r\n" \
                   "Content-Length: #{body.bytesize}\r\n" \
                   "Cache-Control: no-cache\r\n" \
                   "Connection: close\r\n\r\n"
        sock.write(body) if method == 'GET'
      else
        msg = "Not Found"
        sock.print "HTTP/1.1 404 Not Found\r\nContent-Length: #{msg.bytesize}\r\nConnection: close\r\n\r\n#{msg}"
      end
    rescue StandardError
      # ignore client disconnect
    ensure
      sock.close unless sock.closed?
    end
  end
end
