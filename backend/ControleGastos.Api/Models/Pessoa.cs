
namespace ControleGastos.Api.Models;

public class Pessoa // Criando a classe pessoa 
{
    public Guid Id { get; set; } // Criando propriedade ID para Pessoa, lendo e atribuindo o valor a variável.
    public string Nome { get; set; } = string.Empty; // Criando a propriedade Nome, lendo e atribuindo e garantindo que o campo não seja NULO - > ""
    public int Idade { get; set; } // Criando a propriedade Idade, lendo e atribuindo o valor a variável.
    public bool EhMenorDeIdade => Idade < 18;
    public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();

}
    
