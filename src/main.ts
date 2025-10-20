import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SlugAlreadyExistsErrorFilter } from './products/filters/slug-already-exists';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new SlugAlreadyExistsErrorFilter());
  await app.listen(3000);
}
bootstrap();
