const fastify = require('fastify');

const server = fastify({logger: true});

server.addHook('onSend', (request, reply, payload, done) => {
    reply.header('Access-Control-Allow-Origin', '*');
    reply.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    reply.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    done(); 
});

console.log(require('./path/home'))

server.listen({host: '0.0.0.0',port: 4000}, function (err, address) {
    if (err) {
        console.error(err)
        process.exit(1)
    }
    console.log(`Server listening at 
        ${address}`)
})

server.options('*', (reply) => {
    reply.send();
});