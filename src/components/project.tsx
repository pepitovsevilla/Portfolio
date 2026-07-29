'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

import { Icons } from '@/components/icons';
import { TProjectData } from '@/lib/data';

type TProps = {
  project: TProjectData;
  index: number;
};

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 100,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * index,
    },
  }),
};

export const Project = ({ project, index }: TProps) => {
  const {
    title,
    industry,
    role,
    description,
    architecture,
    technologies,
    link,
    image,
    inDevelopment,
  } = project;

  return (
    <motion.div
      variants={fadeInAnimationVariants}
      initial="initial"
      whileInView="animate"
      viewport={{
        once: true,
      }}
      custom={index}
      className="flex h-full flex-col rounded border p-5"
    >
      {image && (
        <div className="relative mb-4 aspect-[8/5] w-full overflow-hidden rounded border">
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${title}`}
              className="group block size-full"
            >
              <Image
                src={image}
                alt={title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          ) : (
            <>
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="bg-background/20 text-muted-foreground absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                <Icons.eyeOff className="size-6" />
                <span className="text-xs font-medium">Preview hidden</span>
              </div>
            </>
          )}
        </div>
      )}
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="text-xl font-medium">{title}</h3>
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition-colors"
          >
            Visit site <Icons.preview className="size-3" />
          </a>
        ) : (
          <span className="text-muted-foreground flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs">
            <Icons.lock className="size-3" />
            Private
          </span>
        )}
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <p className="text-muted-foreground text-sm">
          {industry} · {role}
        </p>
        {inDevelopment && (
          <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
            In development
          </span>
        )}
      </div>
      <p className="text-muted-foreground mb-4">{description}</p>
      {architecture && (
        <details className="bg-muted/40 group mb-4 rounded border-l-2">
          <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-wide transition-colors [&::-webkit-details-marker]:hidden">
            How it&apos;s built
            <Icons.chevronDown className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="text-muted-foreground px-3 pb-2 text-sm">
            {architecture}
          </p>
        </details>
      )}
      <div className="mt-auto flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <span className="rounded-full border px-3 py-1 text-sm" key={tech}>
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
};
