import express from 'express'
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }))
app.set('view engine', 'ejs')

//Liberar acesso a pasta public
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.static(__dirname + '/public'))

import Filme from './models/filme.js'
import Serie from './models/serie.js'

app.get('/', (req, res) => {
    //envio de informação para o EJS
    res.render("index");
}); 
app.get('/filme/add', (req, res) => {
    res.render('filmes/add');
});

app.post('/filme/add', async (req, res) => {
    await Filme.create(req.body);
    res.redirect('/filme');
});

// LIST
app.get(['/filme', '/filme/lst'], async (req, res) => {
    const filmes = await Filme.find();
    res.render('filmes/lst', { filmes });
});

// UPDATE
app.get('/filme/upd/:id', async (req, res) => {
    const filme = await Filme.findById(req.params.id);
    res.render('filmes/upd', { filme });
});

app.post('/filme/upd/:id', async (req, res) => {
    await Filme.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/filme');
});

app.all('/filme/verificar', async (req, res) => {
    const termo = req.query.titulo || req.body?.titulo || '';
    let encontrado = null;

    if (termo) {
        // Verifica se existe (ignorando maiúsculas/minúsculas)
        // Troque 'titulo' pelo nome do campo no seu models/filme.js, se necessário
        encontrado = await Filme.exists({ 
            titulo: { $regex: `^${termo}$`, $options: 'i' } 
        });
    }

    // Você pode renderizar uma página EJS com a resposta...
    res.render('filmes/verificar', { 
        termo, 
        estaNaLista: Boolean(encontrado) 
    });
});
// ADD
app.get('/serie/add', (req, res) => {
    res.render('series/add');
});

app.post('/serie/add', async (req, res) => {
    await Serie.create(req.body);
    res.redirect('/serie');
});

// LIST
app.get(['/serie', '/serie/lst'], async (req, res) => {
    const series = await Serie.find();
    res.render('series/lst', { series });
});

// UPDATE
app.get('/serie/upd/:id', async (req, res) => {
    const serie = await Serie.findById(req.params.id);
    res.render('series/upd', { serie });
});

app.post('/serie/upd/:id', async (req, res) => {
    await Serie.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/serie');
});
app.all('/serie/verificar', async (req, res) => {
    const termo = req.query.titulo || req.body?.titulo || '';
    let encontrado = null;

    if (termo) {
        encontrado = await Serie.exists({ 
            titulo: { $regex: `^${termo}$`, $options: 'i' } 
        });
    }

    res.render('series/verificar', { 
        termo, 
        estaNaLista: Boolean(encontrado) 
    });
});


app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`);
});