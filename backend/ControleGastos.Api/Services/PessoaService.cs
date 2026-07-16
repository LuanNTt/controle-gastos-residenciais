using ControleGastos.Api.Data;
using ControleGastos.Api.DTOs;
using ControleGastos.Api.Exceptions;
using ControleGastos.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Api.Services;

public class PessoaService : IPessoaService
{
    private readonly AppDbContext _context;

    public PessoaService(AppDbContext context)
    {
        _context = context;
    }
    public async Task<PessoaResponseDto> CriarAsync(PessoaCreateDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Nome))
        {
            throw new NegocioException("O nome da pessoa é obrigatório.");
        }

        if (dto.Idade < 0 || dto.Idade > 130)
        {
            throw new NegocioException("A idade informada é inválida.");
        }

        var pessoa = new Pessoa
        {
        Id = Guid.NewGuid(),
        Nome = dto.Nome.Trim(),
        Idade = dto.Idade
        };

        _context.Pessoas.Add(pessoa);
        await _context.SaveChangesAsync();

        return new PessoaResponseDto
        {
            Id = pessoa.Id,
            Nome = pessoa.Nome,
            Idade = pessoa.Idade,
            EhMenorDeIdade = pessoa.EhMenorDeIdade
        };
    }
    public async Task<List<PessoaResponseDto>> ListarAsync()
    {
        return await _context.Pessoas
            .AsNoTracking()
            .OrderBy(p => p.Nome)
            .Select(p => new PessoaResponseDto
            {
                Id = p.Id,
                Nome = p.Nome,
                Idade = p.Idade,
                EhMenorDeIdade = p.Idade < 18
            })
            .ToListAsync();
    }
    public async Task DeletarAsync(Guid id)
    {
        var pessoa = await _context.Pessoas.FirstOrDefaultAsync(p => p.Id == id);

        if (pessoa is null)
        {
            throw new NaoEncontradoException("Pessoa não encontrada.");
        }

        _context.Pessoas.Remove(pessoa);
        await _context.SaveChangesAsync();
    }
}