using ControleGastos.Api.DTOs;
using ControleGastos.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace ControleGastos.Api.Controllers;

[ApiController]
[Route("api/pessoas")]
public class PessoasController : ControllerBase
{
    private readonly IPessoaService _pessoaService;

    public PessoasController(IPessoaService pessoaService)
    {
        _pessoaService = pessoaService;
    }

    [HttpGet]
    public async Task<ActionResult<List<PessoaResponseDto>>> Listar()
    {
        var pessoas = await _pessoaService.ListarAsync();
        return Ok(pessoas);
    }

    [HttpPost]
    public async Task<ActionResult<PessoaResponseDto>> Criar([FromBody] PessoaCreateDto dto)
    {
        var pessoaCriada = await _pessoaService.CriarAsync(dto);
        return CreatedAtAction(nameof(Listar), new { id = pessoaCriada.Id }, pessoaCriada);
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Deletar(Guid id)
    {
        await _pessoaService.DeletarAsync(id);
        return NoContent();
    }
}