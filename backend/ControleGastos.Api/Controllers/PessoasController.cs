using Microsoft.AspNetCore.Mvc; // Importa as ferramentas do AspNet voltadas para o Controller

namespace ControleGastos.Api.controllers;  // Boas práticas de organização de código, separando por pastas e namespaces.

[ApiController] // A classe que será criada é um controller de API
[Route("api/pessoas")] // Define a rota de acesso para o controller, no caso, api/pessoas
public class PessoasController : ControllerBase // Crio a classe extendida de ControllerBase, que é a classe base para controllers de API

{
    [HttpGet] // Define que o método Listar será acessado via GET, ou seja, quando alguém acessar a rota api/pessoas, o método Listar será chamado.
    public IActionResult Listar() // IactionResult é um retorno que permite OK, notfound, Badrequest. O modo mais simples de retornar uma resposta HTTP.     
    {
        return Ok ("Aqui vai a lista de pessoas!");
    }
}

