exports.Home = (server) => {
    server.get('/home', async (request, reply) => {
        console.log('         página home rodando, get')
    });

    server.post('/home', async (request, reply) => {
        console.log('         página home rodando, post')
    });
}