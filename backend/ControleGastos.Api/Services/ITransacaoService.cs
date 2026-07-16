using ControleGastos.Api.DTOs;

namespace ControleGastos.Api.Services;

public interface ITransacaoService
{
    Task<TransacaoResponseDto> CriarAsync(TransacaoCreateDto dto);
    Task<List<TransacaoResponseDto>> ListarAsync();
}