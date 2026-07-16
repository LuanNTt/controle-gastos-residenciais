using System.Net;
using System.Text.Json;
using ControleGastos.Api.Exceptions;

namespace ControleGastos.Api.Middleware;

public class ExceptionMiddleware
{
    private readonly RequestDelegate _next;

    public ExceptionMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (NegocioException ex)
        {
            await EscreverResposta(context, HttpStatusCode.BadRequest, ex.Message);
        }
        catch (NaoEncontradoException ex)
        {
            await EscreverResposta(context, HttpStatusCode.NotFound, ex.Message);
        }
        catch (Exception ex)
        {
            await EscreverResposta(context, HttpStatusCode.InternalServerError, "Ocorreu um erro inesperado: " + ex.Message);
        }
    }

    private static async Task EscreverResposta(HttpContext context, HttpStatusCode statusCode, string mensagem)
    {
        context.Response.ContentType = "application/json";
        context.Response.StatusCode = (int)statusCode;

        var payload = JsonSerializer.Serialize(new { message = mensagem });
        await context.Response.WriteAsync(payload);
    }
}