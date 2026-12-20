import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Customer, CustomerType } from '../../models/logistics.models';
import { CustomerService } from '../../services/customer.service';
import { ToastService } from '../../services/toast.service';
import { extractApiErrorMessage } from '../../services/api-error.util';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

type CustomerSortKey = 'customerCode' | 'name' | 'customerType';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ConfirmDialogComponent],
  templateUrl: './customers.component.html'
})
export class CustomersComponent implements OnInit {
  readonly customers = signal<Customer[]>([]);
  readonly sortKey = signal<CustomerSortKey>('customerCode');
  readonly sortAsc = signal(true);
  readonly sortedCustomers = computed(() => {
    const key = this.sortKey();
    const dir = this.sortAsc() ? 1 : -1;
    return [...this.customers()].sort((a, b) => a[key].localeCompare(b[key]) * dir);
  });

  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);
  readonly selectedCustomer = signal<Customer | null>(null);

  searchTerm = '';
  modalOpen = false;
  editingCustomerId: number | null = null;
  confirmDeleteTarget: Customer | null = null;
  deleting = false;

  readonly customerTypes: CustomerType[] = ['CORPORATE', 'INDIVIDUAL', 'ECOMMERCE', 'ENTERPRISE'];
  readonly form: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly customerService: CustomerService,
    private readonly toastService: ToastService
  ) {
    this.form = this.fb.group({
      customerCode: ['', [Validators.required, Validators.maxLength(30)]],
      name: ['', [Validators.required, Validators.maxLength(120)]],
      phone: ['', [Validators.required, Validators.pattern(/^[+0-9\-\s()]{7,25}$/)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
      customerType: ['CORPORATE', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadCustomers();
  }

  toggleSort(key: CustomerSortKey): void {
    if (this.sortKey() === key) {
      this.sortAsc.update((v) => !v);
    } else {
      this.sortKey.set(key);
      this.sortAsc.set(true);
    }
  }

  loadCustomers(): void {
    this.loading.set(true);
    this.error.set(null);
    this.customerService.getAll(this.searchTerm).subscribe({
      next: (rows) => {
        this.customers.set(rows);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(extractApiErrorMessage(err, 'Failed to load customers.'));
        this.loading.set(false);
      }
    });
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.loadCustomers();
  }

  openCreateModal(): void {
    this.editingCustomerId = null;
    this.form.reset({
      customerCode: `CUST-${Math.floor(1000 + Math.random() * 9000)}`,
      name: '',
      phone: '',
      email: '',
      customerType: 'CORPORATE'
    });
    this.modalOpen = true;
  }

  openEditModal(customer: Customer): void {
    this.editingCustomerId = customer.customerId;
    this.form.reset({
      customerCode: customer.customerCode,
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      customerType: customer.customerType
    });
    this.modalOpen = true;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  saveCustomer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const payload = this.form.getRawValue();
    const request$ = this.editingCustomerId
      ? this.customerService.update(this.editingCustomerId, payload)
      : this.customerService.create(payload);

    request$.subscribe({
      next: (saved) => {
        this.saving.set(false);
        this.modalOpen = false;
        this.toastService.success(
          this.editingCustomerId
            ? `Customer '${saved.name}' updated successfully.`
            : `Customer '${saved.name}' registered successfully.`
        );
        this.loadCustomers();
      },
      error: (err) => {
        this.saving.set(false);
        this.toastService.error(extractApiErrorMessage(err, 'Unable to save customer.'));
      }
    });
  }

  viewDetails(customer: Customer): void {
    this.selectedCustomer.set(customer);
  }

  requestDelete(customer: Customer): void {
    this.confirmDeleteTarget = customer;
  }

  confirmDelete(): void {
    if (!this.confirmDeleteTarget) {
      return;
    }
    const target = this.confirmDeleteTarget;
    this.deleting = true;
    this.customerService.delete(target.customerId).subscribe({
      next: () => {
        this.deleting = false;
        this.confirmDeleteTarget = null;
        if (this.selectedCustomer()?.customerId === target.customerId) {
          this.selectedCustomer.set(null);
        }
        this.toastService.success(`Customer '${target.name}' deleted.`);
        this.loadCustomers();
      },
      error: (err) => {
        this.deleting = false;
        this.confirmDeleteTarget = null;
        this.toastService.error(extractApiErrorMessage(err, 'Failed to delete customer.'));
      }
    });
  }

  hasError(controlName: string): boolean {
    const ctrl = this.form.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }
}
