namespace ControleGastos.Api.Exceptions;

public class NegocioException : Exception
{
    public NegocioException(string message) : base(message)
    {
    }
}


public class NaoEncontradoException : Exception
{
    public NaoEncontradoException(string message) : base(message)
    {
    }
}