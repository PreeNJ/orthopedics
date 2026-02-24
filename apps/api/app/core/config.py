from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = "Ortho SRS API"
    api_prefix: str = ""

    openai_api_key: str = ""
    openai_model: str = "gpt-4o"
    openai_embedding_model: str = "text-embedding-3-large"

    vector_provider: str = "supabase"  # supabase | pinecone
    supabase_url: str = ""
    supabase_key: str = ""
    supabase_table: str = "ortho_guidelines"
    supabase_query_fn: str = "match_ortho_guidelines"

    pinecone_api_key: str = ""
    pinecone_index_name: str = ""
    pinecone_namespace: str = "ortho-guidelines"


settings = Settings()
