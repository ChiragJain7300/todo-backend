/* eslint-disable prettier/prettier */
import { Global, Module } from "@nestjs/common";
import { DataSource } from "typeorm";
import { ConfigService } from "@nestjs/config";

@Global()
@Module({
  providers: [
    {
      provide: DataSource,
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        const dataSource = new DataSource({
          type: "postgres",
          host: config.get("DB_HOST") || "localhost",
          port: Number(config.get("DB_PORT")) || 5432,
          username: config.get("DB_USERNAME"),
          password: config.get("DB_PASSWORD"),
          database: config.get("DB_DATABASE"),
          entities: [__dirname + "/../**/*.entity.{ts,js}"],
          synchronize: true,
          ssl: true,
          extra: {
            ssl: { rejectUnauthorized: false },
          },
        });

        if (!dataSource.isInitialized) {
          await dataSource.initialize();
          console.log("📦 Database Initialized Successfully");
          console.log("Connected DB:", dataSource.options.database);
        }

        return dataSource;
      },
    },
  ],
  exports: [DataSource],
})
export class DatabaseModule {}
