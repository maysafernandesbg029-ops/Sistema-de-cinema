import conexao from "../config/conexao.js";
const FilmeSchema = new conexao.Schema({
  nome: { type: String, required: true},
  genero:{ type: String, required: true},
  ano:{type: Number, required:false},
  tempo:{type: Number, required:false}
 
});
const Filme = 
conexao.model("Filme", FilmeSchema);
export default Filme;