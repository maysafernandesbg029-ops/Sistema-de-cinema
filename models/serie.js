import conexao from "../config/conexao.js";
const SerieSchema = new conexao.Schema({
  nome: { type: String,required: true},
  genero: { type: String,required: true},
  temporadas: {type: Number,required: true}
});
const Serie = 
conexao.model("Serie", SerieSchema);
export default Serie;