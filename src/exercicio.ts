/**
 * Define a interface comum para as páginas (os objetos que serão criados).
 */
abstract class Pagina {
    constructor(protected nome: string) {}

    public abstract display(): void;
    
    public obterNome(): string {
        return this.nome;
    }
}

/**
 * Implementações específicas de páginas.
 */

// Páginas para Currículo
class PaginaDeHabilidades extends Pagina {
    constructor() {
        super("Página de Habilidades");
    }
    public display(): void {
        console.log(`[Currículo] Exibindo a ${this.obterNome()}`);
    }
}

class PaginaDeEducacao extends Pagina {
    constructor() {
        super("Página de Educação");
    }
    public display(): void {
        console.log(`[Currículo] Exibindo a ${this.obterNome()}`);
    }
}

class PaginaDeExperiencia extends Pagina {
    constructor() {
        super("Página de Experiência");
    }
    public display(): void {
        console.log(`[Currículo] Exibindo a ${this.obterNome()}`);
    }
}

// Páginas para Relatório
class PaginaDeIntroducao extends Pagina {
    constructor() {
        super("Página de Introdução");
    }
    public display(): void {
        console.log(`[Relatório] Exibindo a ${this.obterNome()}`);
    }
}

class PaginaDeResultados extends Pagina {
    constructor() {
        super("Página de Resultados");
    }
    public display(): void {
        console.log(`[Relatório] Exibindo a ${this.obterNome()}`);
    }
}

class PaginaDeConclusao extends Pagina {
    constructor() {
        super("Página de Conclusão");
    }
    public display(): void {
        console.log(`[Relatório] Exibindo a ${this.obterNome()}`);
    }
}

class PaginaDeSumario extends Pagina {
    constructor() {
        super("Página de Resumo");
    }
    public display(): void {
        console.log(`[Relatório] Exibindo a ${this.obterNome()}`);
    }
}

class PaginaDeBibliografia extends Pagina {
    constructor() {
        super("Página de Bibliografia");
    }
    public display(): void {
        console.log(`[Relatório] Exibindo a ${this.obterNome()}`);
    }
}

/**
 * Define a estrutura básica do documento e o Factory Method.
 */
abstract class Documento {
    protected paginas: Pagina[] = [];

    constructor() {
        this.criarPaginas(); 
    }

    /**
     * @protected
     */
    protected abstract criarPaginas(): void;

    public obterPaginas(): Pagina[] {
        return this.paginas;
    }

    public listarPaginas(title: string): void {
        console.log(`\n${title} -------`);
        this.paginas.forEach(pagina => {
            console.log(pagina.obterNome());
        });
    }

    public apresentarDocumento(): void {
        console.log("=======================================================");
        console.log(`Iniciando a apresentação do documento: ${this.constructor.name}`);
        console.log("=======================================================");
        
        this.paginas.forEach(pagina => {
            pagina.display(); 
        });
        console.log("=======================================================\n");
    }
}

/**
 * Implementa o Factory Method para produzir páginas específicas.
 */

class Curriculo extends Documento {
    protected criarPaginas(): void {
        // Criação de páginas específicas para Currículo
        this.paginas.push(new PaginaDeHabilidades());
        this.paginas.push(new PaginaDeEducacao());
        this.paginas.push(new PaginaDeExperiencia());
    }
}

class Relatorio extends Documento {
    protected criarPaginas(): void {
        // Criação de páginas específicas para Relatório
        this.paginas.push(new PaginaDeIntroducao());
        this.paginas.push(new PaginaDeResultados());
        this.paginas.push(new PaginaDeConclusao());
        this.paginas.push(new PaginaDeSumario());
        this.paginas.push(new PaginaDeBibliografia());
    }
}

/**
 * Classe Principal (Client)
 * Demonstra a funcionalidade do sistema.
 */
class Principal {
    public static executar(): void {

        console.log("--- 1. Criação e Listagem de Páginas ---");
        
        const curriculo: Documento = new Curriculo();
        curriculo.listarPaginas("Currículo");

        const relatorio: Documento = new Relatorio();
        relatorio.listarPaginas("Relatório");

        console.log("\n--- 2. Demonstração do Polimorfismo (Chamada de display()) ---\n");

        curriculo.apresentarDocumento();
        relatorio.apresentarDocumento();
    }
}

// Execução
Principal.executar();

// --- Saída Esperada no Console: ---
// --- 1. Criação e Listagem de Páginas ---

// Currículo -------
// Página de Habilidades
// Página de Educação
// Página de Experiência

// Relatório -------
// Página de Introdução
// Página de Resultados
// Página de Conclusão
// Página de Resumo
// Página de Bibliografia

// --- 2. Demonstração do Polimorfismo (Chamada de display()) ---

// =======================================================
// Iniciando a apresentação do documento: Currículo
// =======================================================
// [Currículo] Exibindo a Página de Habilidades
// [Currículo] Exibindo a Página de Educação
// [Currículo] Exibindo a Página de Experiência
// =======================================================

// =======================================================
// Iniciando a apresentação do documento: Relatorio
// =======================================================
// [Relatório] Exibindo a Página de Introdução
// [Relatório] Exibindo a Página de Resultados
// [Relatório] Exibindo a Página de Conclusão
// [Relatório] Exibindo a Página de Resumo
// [Relatório] Exibindo a Página de Bibliografia
// =======================================================