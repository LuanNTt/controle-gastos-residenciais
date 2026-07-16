using ControleGastos.Api.DTOs;

namespace ControleGastos.Api.Services;

public interface IPessoaService
{
    Task<PessoaResponseDto> CriarAsync(PessoaCreateDto dto);
    Task<List<PessoaResponseDto>> ListarAsync();
    Task DeletarAsync(Guid id);
}