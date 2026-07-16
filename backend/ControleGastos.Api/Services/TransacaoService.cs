using ControleGastos.Api.Data;
using ControleGastos.Api.DTOs;
using ControleGastos.Api.Exceptions;
using ControleGastos.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.Api.Services;

public class TransacaoService : ITransacaoService
{
    private readonly AppDbContext _context;

    public TransacaoService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<TransacaoResponseDto> CriarAsync(TransacaoCreateDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Descricao))
        {
            throw new NegocioException("A descrição da transação é obrigatória.");
        }

        if (dto.Valor <= 0)
        {
            throw new NegocioException("O valor da transação deve ser maior que zero.");
        }

        var pessoa = await _context.Pessoas.FirstOrDefaultAsync(p => p.Id == dto.PessoaId);
        if (pessoa is null)
        {
            throw new NaoEncontradoException("A pessoa informada não foi encontrada. Verifique o PessoaId.");
        }

        if (pessoa.EhMenorDeIdade && dto.Tipo == TipoTransacao.Receita)
        {
            throw new NegocioException("Pessoas menores de idade só podem cadastrar transações do tipo despesa.");
        }

        var transacao = new Transacao
        {
            Id = Guid.NewGuid(),
            Descricao = dto.Descricao.Trim(),
            Valor = dto.Valor,
            Tipo = dto.Tipo,
            PessoaId = pessoa.Id
        };

        _context.Transacoes.Add(transacao);
        await _context.SaveChangesAsync();

        return new TransacaoResponseDto
        {
            Id = transacao.Id,
            Descricao = transacao.Descricao,
            Valor = transacao.Valor,
            Tipo = transacao.Tipo,
            PessoaId = transacao.PessoaId,
            PessoaNome = pessoa.Nome
        };
    }

    public async Task<List<TransacaoResponseDto>> ListarAsync()
    {
        return await _context.Transacoes
            .AsNoTracking()
            .Include(t => t.Pessoa)
            .OrderByDescending(t => t.Id)
            .Select(t => new TransacaoResponseDto
            {
                Id = t.Id,
                Descricao = t.Descricao,
                Valor = t.Valor,
                Tipo = t.Tipo,
                PessoaId = t.PessoaId,
                PessoaNome = t.Pessoa != null ? t.Pessoa.Nome : string.Empty
            })
            .ToListAsync();
    }
}